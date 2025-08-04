import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Logger,
  UseInterceptors,
} from '@nestjs/common';
import { CacheInterceptor } from '@nestjs/cache-manager';
import { LocationService } from './location.service';
import { InternalServerErrorException } from '@nestjs/common';

@Controller('/api/location')
export class LocationController {
  private readonly logger = new Logger(LocationController.name);

  constructor(private readonly locationService: LocationService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  @UseInterceptors(CacheInterceptor)
  async findAll() {
    this.logger.log('Request received: GET /location');
    try {
      const location = await this.locationService.findAll();
      this.logger.log(
        `Successfully retrieved ${location.location.length} location.`,
      );
      return location;
    } catch (error) {
      this.logger.error('Failed to retrieve location.', error.stack);
      throw new InternalServerErrorException('Failed to fetch location.');
    }
  }
}
