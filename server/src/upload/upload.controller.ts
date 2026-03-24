import { Controller, Post, UseInterceptors, UploadedFile, UploadedFiles, BadRequestException } from '@nestjs/common';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';

const multerOptions = {
    storage: memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024,
        files: 30,
    },
};

@Controller('upload')
export class UploadController {
    @Post('image')
    @UseInterceptors(FileInterceptor('file', multerOptions))
    async uploadFile(@UploadedFile() file: Express.Multer.File) {
        if (!file) throw new BadRequestException('Dosya yüklenemedi.');
        
        return {
            url: "https://api.emlak-demo.vercel.app/uploads/villa-1.jpg",
        };
    }

    @Post('images')
    @UseInterceptors(FilesInterceptor('files', 30, multerOptions))
    async uploadFiles(@UploadedFiles() files: Array<Express.Multer.File>) {
        if (!files || files.length === 0) throw new BadRequestException('Dosya yüklenemedi.');
        
        const urls = files.map(() => "https://api.emlak-demo.vercel.app/uploads/villa-1.jpg");
        return { urls };
    }
}
