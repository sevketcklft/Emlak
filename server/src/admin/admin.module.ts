import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminService } from './admin.service';
import { Admin } from './entities/admin.entity';
import { ListingModule } from '../listing/listing.module';
import { AdminController } from './admin.controller';

@Module({
    imports: [TypeOrmModule.forFeature([Admin]), ListingModule],
    providers: [AdminService],
    controllers: [AdminController],
    exports: [AdminService],
})
export class AdminModule { }
