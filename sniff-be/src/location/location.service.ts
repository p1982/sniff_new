import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Location } from '../repository/Location.entity';
import { Repository } from 'typeorm';
import { InternalServerErrorException } from '@nestjs/common';

@Injectable()
export class LocationService {
  private readonly logger = new Logger(LocationService.name);

  constructor(
    @InjectRepository(Location)
    private readonly locationRepository: Repository<Location>,
  ) {}

  async findAll(): Promise<Record<string, Location[]>> {
    this.logger.log('Fetching all location from the database...');
    try {
      const location = await this.locationRepository.find();
      this.logger.log(`Successfully fetched ${location.length} location.`);
      return { location };
    } catch (err) {
      this.logger.error('Failed to fetch location.', err.stack);
      throw new InternalServerErrorException('Failed to fetch location.');
    }
  }
}
