import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Logger,
  UseInterceptors,
  Query,
  BadRequestException,
} from '@nestjs/common';
import { CacheInterceptor } from '@nestjs/cache-manager';
import { AnimalService } from './animal.service';
import { InternalServerErrorException } from '@nestjs/common';

@Controller('/api/animals')
export class AnimalController {
  private readonly logger = new Logger(AnimalController.name);

  constructor(private readonly animalService: AnimalService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  @UseInterceptors(CacheInterceptor)
  async findAll(
    @Query('sortField') sortField?: string,
    @Query('sortOrder') sortOrder?: 'ASC' | 'DESC',
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
    @Query() filters?: Record<string, any>,
  ) {
    this.logger.log('Request received: GET /animals with query parameters.');

    try {
      const validSortOrder = sortOrder === 'ASC' || sortOrder === 'DESC';
      if (sortField && !validSortOrder) {
        throw new BadRequestException('Invalid sort order.');
      }

      const sort =
        sortField && sortOrder
          ? [{ field: sortField, order: sortOrder }]
          : undefined;

      const animals = await this.animalService.findAll(
        sort,
        filters,
        page,
        limit,
      );

      this.logger.log(
        `Successfully retrieved ${animals.animals.length} animals.`,
      );
      return animals;
    } catch (error) {
      this.logger.error('Failed to retrieve animals.', error.stack);
      throw new InternalServerErrorException('Failed to fetch animals.');
    }
  }
}
