import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ListingService } from './listing.service';
import { ListingController } from './listing.controller';
import { Listing } from './listing.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Listing])],
    providers: [ListingService],
    controllers: [ListingController],
    exports: [ListingService],
})
export class ListingModule { }
