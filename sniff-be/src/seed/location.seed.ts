import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Location } from '../repository/Location.entity';

@Injectable()
export class LocationSeeder {
  private readonly logger = new Logger(LocationSeeder.name);

  constructor(
    @InjectRepository(Location)
    private readonly locationRepository: Repository<Location>,
  ) {}

  async seed(): Promise<void> {
    const cities = [
      'Київ',
      'Львів',
      'Одеса',
      'Дніпро',
      'Харків',
      'Запоріжжя',
      'Вінниця',
      'Полтава',
      'Тернопіль',
      'Чернівці',
      'Черкаси',
      'Чернігів',
      'Рівне',
      'Луцьк',
      'Ужгород',
      'Івано-Франківськ',
      'Миколаїв',
      'Херсон',
      'Суми',
      'Житомир',
      'Кропивницький',
      'Маріуполь',
      'Краматорськ',
      'Кременчук',
      'Біла Церква',
      'Слов’янськ',
      'Мелітополь',
      'Ковель',
      'Калуш',
      'Бровари',
    ];

    try {
      this.logger.log('Starting location seeding...');

      for (const city of cities) {
        const existingLocation = await this.locationRepository.findOne({
          where: { city },
        });

        if (!existingLocation) {
          const newLocation = this.locationRepository.create({ city });
          await this.locationRepository.save(newLocation);
          this.logger.log(`Added city: ${city}`);
        } else {
          this.logger.log(`City already exists: ${city}`);
        }
      }

      this.logger.log('Location seeding completed successfully.');
    } catch (error) {
      this.logger.error('Failed to seed locations.', error.stack);
      throw error;
    }
  }
}
