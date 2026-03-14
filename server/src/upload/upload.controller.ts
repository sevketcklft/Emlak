import { Controller, Post, UseInterceptors, UploadedFile, UploadedFiles, UseGuards, BadRequestException } from '@nestjs/common';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CloudinaryService } from './cloudinary.service';

// İzin verilen MIME tipleri
const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

const multerOptions = {
    // Vercel serverless (read-only) uyumluluğu için diskStorage yerine memoryStorage kullanılıyor
    storage: memoryStorage(),
    // MIME tipi kontrolü — yalnızca gerçek resim dosyaları kabul edilir
    fileFilter: (req: any, file: Express.Multer.File, cb: any) => {
        if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
            return cb(new BadRequestException(`Geçersiz dosya tipi: ${file.mimetype}. Sadece JPG, PNG, WebP ve GIF kabul edilir.`), false);
        }
        cb(null, true);
    },
    limits: {
        fileSize: MAX_FILE_SIZE,
        files: 10,
    },
};

@Controller('upload')
@UseGuards(JwtAuthGuard)
export class UploadController {
    constructor(private readonly cloudinaryService: CloudinaryService) { }

    @Post('image')
    @UseInterceptors(FileInterceptor('file', multerOptions))
    async uploadFile(@UploadedFile() file: Express.Multer.File) {
        if (!file) throw new BadRequestException('Dosya yüklenemedi.');

        try {
            const result = await this.cloudinaryService.uploadFile(file);
            return {
                url: result.secure_url,
            };
        } catch (error) {
            throw new BadRequestException('Cloudinary yükleme hatası.');
        }
    }

    @Post('images')
    @UseInterceptors(FilesInterceptor('files', 10, multerOptions))
    async uploadFiles(@UploadedFiles() files: Array<Express.Multer.File>) {
        if (!files || files.length === 0) throw new BadRequestException('Dosya yüklenemedi.');

        try {
            const uploadPromises = files.map(file => this.cloudinaryService.uploadFile(file));
            const results = await Promise.all(uploadPromises);

            const urls = results.map(result => result.secure_url);
            return { urls };
        } catch (error) {
            throw new BadRequestException('Cloudinary çoklu yükleme hatası.');
        }
    }
}
