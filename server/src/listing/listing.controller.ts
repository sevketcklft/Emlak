import { Controller, Get, Post, Delete, Put, Body, Param, Query, UseGuards } from '@nestjs/common';
import { Throttle, ThrottlerGuard } from '@nestjs/throttler';
import { ListingService } from './listing.service';
import { Listing } from './listing.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('listings')
export class ListingController {
    constructor(private readonly listingService: ListingService) { }

    @Get()
    findAll(@Query() query: any): Promise<Listing[]> {
        return this.listingService.findAll(query);
    }

    @Get('locations')
    getLocations(): Promise<any[]> {
        return this.listingService.getLocations();
    }

    @Get('stats')
    getStats(): Promise<any> {
        return this.listingService.getStats();
    }

    @Get('slug/:slug')
    findBySlug(@Param('slug') slug: string): Promise<Listing | null> {
        return this.listingService.findBySlug(slug);
    }

    @Get(':id')
    findOne(@Param('id') id: string): Promise<Listing | null> {
        return this.listingService.findOne(+id);
    }

    // IP başına saatte 1 kez sayılır (şişirme koruması)
    @UseGuards(ThrottlerGuard)
    @Throttle({ default: { limit: 1, ttl: 3600000 } })
    @Post(':id/view')
    async incrementViewCount(@Param('id') id: string) {
        await this.listingService.incrementViewCount(+id);
        return { success: true };
    }

    @UseGuards(ThrottlerGuard)
    @Throttle({ default: { limit: 1, ttl: 3600000 } })
    @Post('slug/:slug/view')
    async incrementViewCountBySlug(@Param('slug') slug: string) {
        const listing = await this.listingService.findBySlug(slug);
        if (listing) {
            await this.listingService.incrementViewCount(listing.id);
        }
        return { success: true };
    }

    @UseGuards(JwtAuthGuard)
    @Post()
    create(@Body() listing: Listing): Promise<Listing> {
        return this.listingService.create(listing);
    }

    @UseGuards(JwtAuthGuard)
    @Put(':id')
    async update(@Param('id') id: string, @Body() updateData: Partial<Listing>) {
        return this.listingService.update(+id, updateData);
    }

    @UseGuards(JwtAuthGuard)
    @Delete(':id')
    async remove(@Param('id') id: string): Promise<void> {
        await this.listingService.remove(+id);
    }

    // Tüm ilanları sil — devre dışı bırakıldı (güvenlik)
    // Gerekirse doğrudan veritabanından yap
    // @UseGuards(JwtAuthGuard)
    // @Delete()
    // async removeAll(): Promise<void> { ... }
}
