import { Controller, Get, Post, Delete, Put, Body, Param, Query, UseGuards } from '@nestjs/common';
import { Throttle, ThrottlerGuard } from '@nestjs/throttler';
import { ListingService } from './listing.service';

@Controller('listings')
export class ListingController {
    constructor(private readonly listingService: ListingService) { }

    @Get()
    findAll(@Query() query: any) {
        return this.listingService.findAll(query);
    }

    @Get('locations')
    getLocations() {
        return this.listingService.getLocations();
    }

    @Get('stats')
    getStats() {
        return this.listingService.getStats();
    }

    @Get('slug/:slug')
    findBySlug(@Param('slug') slug: string) {
        return this.listingService.findBySlug(slug);
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.listingService.findOne(+id);
    }

    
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

    @Post()
    create(@Body() listing: any) {
        return this.listingService.create(listing);
    }

    @Put(':id')
    async update(@Param('id') id: string, @Body() updateData: any) {
        return this.listingService.update(+id, updateData);
    }

    @Delete(':id')
    async remove(@Param('id') id: string) {
        await this.listingService.remove(+id);
    }
}
