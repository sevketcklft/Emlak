import { Controller, Post, Body, UnauthorizedException, Res, HttpCode } from '@nestjs/common';
import type { Response } from 'express';
import { AuthService } from './auth.service';
import { Throttle } from '@nestjs/throttler';
import { ConfigService } from '@nestjs/config';

@Controller('auth')
export class AuthController {
    constructor(
        private authService: AuthService,
        private config: ConfigService,
    ) { }

    // Dakikada max 10 giriş denemesi (brute force koruması)
    @Throttle({ default: { limit: 10, ttl: 60000 } })
    @Post('login')
    @HttpCode(200)
    async login(@Body() body: { username: string; password: string }, @Res({ passthrough: true }) res: Response) {
        const admin = await this.authService.validateAdmin(body.username, body.password);
        if (!admin) {
            throw new UnauthorizedException('Geçersiz kullanıcı adı veya şifre');
        }
        const { access_token } = await this.authService.login(admin);

        const isProduction = this.config.get('NODE_ENV') === 'production';

        // Token'ı HttpOnly cookie olarak gönder (JavaScript erişemez)
        res.cookie('auth_token', access_token, {
            httpOnly: true,
            secure: isProduction,         // Üretimde sadece HTTPS
            sameSite: isProduction ? 'none' : 'lax', // Cross-origin istekler için none olmak zorunda (Vercel)
            maxAge: 24 * 60 * 60 * 1000, // 1 gün
            path: '/',
        });

        return { success: true, message: 'Giriş başarılı', token: access_token };
    }

    @Post('logout')
    @HttpCode(200)
    logout(@Res({ passthrough: true }) res: Response) {
        res.clearCookie('auth_token', { path: '/' });
        return { success: true, message: 'Çıkış başarılı' };
    }
}
