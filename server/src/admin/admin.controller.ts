import { Controller, Get, UseGuards } from '@nestjs/common';
import { ListingService } from '../listing/listing.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('admin')
@UseGuards(JwtAuthGuard)
export class AdminController {
    constructor(private readonly listingService: ListingService) { }

    @Get('stats')
    async getStats() {
        return this.listingService.getDashboardStats();
    }
}
