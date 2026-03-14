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

  // CORS — sadece tanımlı frontend adresine izin ver
  const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
  app.enableCors({
    origin: frontendUrl,
    methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE', 'OPTIONS'],
    credentials: true, // HttpOnly cookie için gerekli
    allowedHeaders: ['Content-Type', 'Authorization'],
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
