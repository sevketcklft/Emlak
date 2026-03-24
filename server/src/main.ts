import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module';
import { join } from 'path';
import cookieParser = require('cookie-parser');
import { GlobalExceptionFilter } from './common/filters/global-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  
  app.use(cookieParser());

  
  app.useGlobalFilters(new GlobalExceptionFilter());

  
  app.useStaticAssets(join(__dirname, '..', 'uploads'), {
    prefix: '/uploads/',
  });

  
  const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
  const allowedOrigins = frontendUrl.split(',').map(u => u.trim());

  app.enableCors({
    origin: (origin: string | undefined, callback: (err: Error | null, allow?: boolean) => void) => {
      
      if (!origin) return callback(null, true);
      
      if (allowedOrigins.some(allowed => origin === allowed)) return callback(null, true);
      
      if (origin.endsWith('.vercel.app')) return callback(null, true);
      
      if (origin.startsWith('http://localhost')) return callback(null, true);
      callback(new Error('CORS policy: Origin not allowed'));
    },
    methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE', 'OPTIONS'],
    credentials: true,
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept', 'X-Requested-With'],
  });

  
  await app.init();
  return app.getHttpAdapter().getInstance();
}


if (process.env.NODE_ENV !== 'production' && !process.env.VERCEL) {
  bootstrap().then((expressApp) => {
    const port = process.env.PORT || 3001;
    expressApp.listen(port, () => {
      console.log(`[INFO] Sunucu ${port} portunda çalışıyor (Local).`);
    });
  });
}


let cachedServer: any;

export default async function handler(req: any, res: any) {
  if (!cachedServer) {
    cachedServer = await bootstrap();
  }
  return cachedServer(req, res);
}
