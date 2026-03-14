import {
    ExceptionFilter,
    Catch,
    ArgumentsHost,
    HttpException,
    HttpStatus,
    Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
    private readonly logger = new Logger(GlobalExceptionFilter.name);

    catch(exception: unknown, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        const request = ctx.getRequest<Request>();

        // Determine the status code
        const status =
            exception instanceof HttpException
                ? exception.getStatus()
                : HttpStatus.INTERNAL_SERVER_ERROR;

        // Determine the error message
        // In production, mask 500 errors to prevent leaking stack traces and server internals
        let message: any =
            exception instanceof HttpException ? exception.getResponse() : 'Sunucu Hatası (Internal Server Error)';

        if (process.env.NODE_ENV === 'production' && status === HttpStatus.INTERNAL_SERVER_ERROR) {
            message = 'Sunucu Hatası (Internal Server Error)';
            // Sadece geliştirici veya loglarda görmek için hata detayını logla
            this.logger.error(`[${request.method}] ${request.url}`, exception instanceof Error ? exception.stack : JSON.stringify(exception));
        } else if (status === HttpStatus.INTERNAL_SERVER_ERROR) {
            // Geliştirme ortamında stack trace'i logla
            this.logger.error(`[${request.method}] ${request.url}`, exception instanceof Error ? exception.stack : JSON.stringify(exception));
        }

        response.status(status).json({
            success: false,
            statusCode: status,
            timestamp: new Date().toISOString(),
            path: request.url,
            message: typeof message === 'string' ? message : (message as any).message || message,
        });
    }
}
