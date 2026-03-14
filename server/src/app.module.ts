import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ListingModule } from './listing/listing.module';
import { Listing } from './listing/listing.entity';
import { AdminModule } from './admin/admin.module';
import { AuthModule } from './auth/auth.module';
import { Admin } from './admin/entities/admin.entity';
import { UploadModule } from './upload/upload.module';

@Module({
  imports: [
    // Ortam değişkenlerini yükle (.env dosyasından)
    ConfigModule.forRoot({ isGlobal: true }),

    // Rate limiting — varsayılan: 1 dakikada 60 istek
    ThrottlerModule.forRoot([{
      ttl: 60000,
      limit: 60,
    }]),

    // Veritabanı — Neon / Serverless uyumu için DATABASE_URL'i destekler
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const databaseUrl = config.get('DATABASE_URL');

        return {
          type: 'postgres',
          ...(databaseUrl
            ? { url: databaseUrl, ssl: true }
            : {
              host: config.get<string>('DB_HOST', 'localhost'),
              port: config.get<number>('DB_PORT', 5432),
              username: config.get<string>('DB_USER', 'postgres'),
              password: config.get<string>('DB_PASS'),
              database: config.get<string>('DB_NAME', 'yasin_emlak'),
            }),
          entities: [Listing, Admin],
          // Üretimde false olmalı! Migration kullan.
          synchronize: config.get('NODE_ENV') !== 'production',
        };
      },
    }),

    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'uploads'),
      serveRoot: '/uploads',
    }),

    ListingModule,
    AdminModule,
    AuthModule,
    UploadModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
