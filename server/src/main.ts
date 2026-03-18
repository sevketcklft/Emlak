import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module';
import { join } from 'path';
import cookieParser = require('cookie-parser');
import { GlobalExceptionFilter } from './common/filters/global-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // Cookie parser — HttpOnly cookie desteği için gerekli
  app.use(cookieParser());

  // Global error handler — hassas bilgileri gizler
  app.useGlobalFilters(new GlobalExceptionFilter());

  // Static uploads klasörü
  app.useStaticAssets(join(__dirname, '..', 'uploads'), {
    prefix: '/uploads/',
  });

  // CORS — frontend adreslerinden gelen isteklere izin ver
  const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
  const allowedOrigins = frontendUrl.split(',').map(u => u.trim());

  app.enableCors({
    origin: (origin: string | undefined, callback: (err: Error | null, allow?: boolean) => void) => {
      // Sunucu-sunucu (server-to-server) isteklerinde origin olmaz
      if (!origin) return callback(null, true);
      // Tanımlı origin listesinde mi?
      if (allowedOrigins.some(allowed => origin === allowed)) return callback(null, true);
      // Vercel preview deployment'ları otomatik kabul et
      if (origin.endsWith('.vercel.app')) return callback(null, true);
      // Localhost geliştirme
      if (origin.startsWith('http://localhost')) return callback(null, true);
      callback(new Error('CORS policy: Origin not allowed'));
    },
    methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE', 'OPTIONS'],
    credentials: true,
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept', 'X-Requested-With'],
  });

  // Init Nest application wrapper
  await app.init();
  return app.getHttpAdapter().getInstance();
}

// Local Development
if (process.env.NODE_ENV !== 'production' && !process.env.VERCEL) {
  bootstrap().then((expressApp) => {
    const port = process.env.PORT || 3001;
    expressApp.listen(port, () => {
      console.log(`[INFO] Sunucu ${port} portunda çalışıyor (Local).`);
    });
  });
}

// Serverless Export
let cachedServer: any;

export default async function handler(req: any, res: any) {
  if (!cachedServer) {
    cachedServer = await bootstrap();
  }
  return cachedServer(req, res);
}
