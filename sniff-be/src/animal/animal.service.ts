import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Animal } from '../repository/Animal.entity';
import { AnimalImage } from '../repository/AnimalImage.entity';
import { Between, ILike, In, Like, Not, Or, Repository } from 'typeorm';
import { InternalServerErrorException } from '@nestjs/common';
import { FindOptionsWhere } from 'typeorm';

@Injectable()
export class AnimalService {
  private readonly logger = new Logger(AnimalService.name);

  constructor(
    @InjectRepository(Animal)
    private readonly animalRepository: Repository<Animal>,
    @InjectRepository(AnimalImage)
    private readonly animalImageRepository: Repository<AnimalImage>,
  ) {}

  async findAll(
    sort?: { field: string; order: 'ASC' | 'DESC' }[],
    filters?: Record<string, any>,
    page = 1,
    limit = 10,
  ): Promise<Record<string, any>> {
    this.logger.log(
      'Fetching all animals with advanced sorting, filtering, and pagination...',
      limit,
      filters,
    );
    this.logger.log(`Filters: ${JSON.stringify(filters)}`);
    this.logger.log(`Sort: ${JSON.stringify(sort)}`);
    this.logger.log(`Pagination - Page: ${page}, Limit: ${limit}`);
    try {
      delete filters.limit;
      delete filters.sortField;
      delete filters.sortOrder;

      const where: FindOptionsWhere<Animal> = {};
      const relations = ['images', 'location'];

      if (filters && typeof filters === 'object') {
        for (const [key, value] of Object.entries(filters)) {
          if (Array.isArray(value) && value.length === 2 && key === 'date') {
            where.createdAt = Between(new Date(value[0]), new Date(value[1]));
          } else if (
            Array.isArray(value) &&
            value.length === 1 &&
            key === 'date'
          ) {
            const date = new Date(value[0]);
            const startOfDay = new Date(date.setHours(0, 0, 0, 0));
            const endOfDay = new Date(date.setHours(23, 59, 59, 999));
            where.createdAt = Between(startOfDay, endOfDay);
          } else if (Array.isArray(value) && key === 'color') {
            where[key] = In(value);
          } else if (typeof value === 'string' && key === 'location') {
            where.location = { city: value };
          } else if (key === 'age' && Array.isArray(value)) {
            const ageConditions = value.map((ageRange) => {
              const [minAge, maxAge] = ageRange.split('-').map(Number);
              return Between(minAge, maxAge);
            });
            if (ageConditions.length > 1) {
              where.age = ageConditions.reduce((prev, current) =>
                prev ? Or(prev, current) : current,
              );
            } else {
              where.age = ageConditions[0];
            }
          } else if (Array.isArray(value) && value.length === 2) {
            where[key] = Between(value[0], value[1]);
          } else if (key === 'attributes' && typeof !!value === 'boolean') {
            if (value) {
              where.attributes = ILike(`%Vaccinated%`);
            } else {
              where.attributes = Not(ILike(`%Vaccinated%`));
            }
          } else if (key === 'diseases' && typeof !!value === 'boolean') {
            this.logger.log(`${value}`, 'Disease Filter:');
            if (value === 'true') {
              where.diseases = Not(ILike('%Відсутні хвороби%'));
            } else {
              where.diseases = ILike('%Відсутні хвороби%');
            }
          } else if (typeof value === 'string' && value.includes('%')) {
            where[key] = Like(value);
          } else if (key === 'size' && Array.isArray(value)) {
            where.size = In(value);
          } else {
            where[key] = value;
          }
        }
      }

      const order: Record<string, 'ASC' | 'DESC'> = {};
      if (sort) {
        for (const { field, order: sortOrder } of sort) {
          order[field] = sortOrder;
        }
      }

      const take = limit > 0 ? limit : 10;
      const skip = (page > 0 ? page - 1 : 0) * take;
      this.logger.log(`Pagination - Page: ${page}, Limit: ${limit}`, where);

      const [animals, total] = await this.animalRepository.findAndCount({
        where,
        relations,
        order,
        take,
        skip,
      });

      this.logger.log(
        `Successfully fetched ${animals.length} animals out of ${total} with advanced sorting, filtering, and pagination.`,
      );

      return {
        animals,
        total,
        page,
        limit: take,
      };
    } catch (err) {
      this.logger.error('Failed to fetch animals.', err.stack);
      throw new InternalServerErrorException('Failed to fetch animals.');
    }
  }

  async create(animal: Partial<Animal>): Promise<void> {
    this.logger.log(
      `Attempting to create an animal with data: ${JSON.stringify(animal)}`,
    );

    try {
      const newAnimal = this.animalRepository.create(animal);
      await this.animalRepository.save(newAnimal);
      this.logger.log('Animal created successfully.');
    } catch (error) {
      this.logger.error('Error occurred while creating an animal', error.stack);
      throw new InternalServerErrorException('Failed to create animal.');
    }
  }

  async deleteAllAnimals(): Promise<void> {
    try {
      this.logger.log('Deleting all animals from the database...');
      await this.animalRepository.clear();
      this.logger.log('All animals deleted successfully.');
    } catch (error) {
      this.logger.error('Failed to delete animals:', error.stack);
      throw new InternalServerErrorException('Failed to delete animals.');
    }
  }
}
