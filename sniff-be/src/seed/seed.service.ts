import { AnimalSeeder } from './animal.seed';
import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../repository/User.entity';
import { Organization } from '../repository/Organization.entity';
import { Location } from '../repository/Location.entity';
import { Animal } from '../repository/Animal.entity';
import { AnimalImage } from '../repository/AnimalImage.entity';
import { Favorite } from '../repository/Favorite.entity';
import { AuthService } from '../auth/auth.service';
import { AnimalService } from '../animal/animal.service';
import { LocationSeeder } from './location.seed';
import { AnimalImageSeeder } from './animalImage.seed';

@Injectable()
export class SeedService {
  private readonly logger = new Logger(SeedService.name);

  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,

    @InjectRepository(Organization)
    private organizationRepository: Repository<Organization>,

    @InjectRepository(Location)
    private locationRepository: Repository<Location>,

    @InjectRepository(Animal)
    private animalRepository: Repository<Animal>,

    @InjectRepository(AnimalImage)
    private animalImageRepository: Repository<AnimalImage>,

    @InjectRepository(Favorite)
    private favoriteRepository: Repository<Favorite>,

    private readonly authService: AuthService,
    private readonly animalSeeder: AnimalSeeder,
    private readonly animalService: AnimalService,
    private readonly locationSeeder: LocationSeeder,
    private readonly animalImageSeeder: AnimalImageSeeder,
  ) {}

  async hasDataInTable(tableName: string): Promise<boolean> {
    this.logger.log(`Checking if data exists in table: ${tableName}`);
    let count = 0;
    switch (tableName) {
      case 'user':
        count = await this.userRepository.count();
        break;
      case 'organization':
        count = await this.organizationRepository.count();
        break;
      case 'location':
        count = await this.locationRepository.count();
        break;
      case 'animal':
        count = await this.animalRepository.count();
        break;
      case 'animalImage':
        count = await this.animalImageRepository.count();
        break;
      case 'favorite':
        count = await this.favoriteRepository.count();
        break;
      default:
        this.logger.warn(`Table ${tableName} does not exist.`);
        break;
    }
    this.logger.log(`Found ${count} record(s) in table: ${tableName}`);
    return count > 0;
  }

  async seed() {
    try {
      this.logger.log('Starting the seeding process.');

      const locationExists = await this.hasDataInTable('location');
      if (!locationExists) {
        this.logger.log('Seeding location data...');
        await this.locationSeeder.seed();
        this.logger.log('Location data seeded successfully.');
      }

      const userExists = await this.hasDataInTable('user');
      if (!userExists) {
        this.logger.log('Seeding user data...');
        const hashedPassword = await this.authService.hashPassword('password');
        const newUser = this.userRepository.create({
          firstName: 'Іван',
          lastName: 'Коваленко',
          email: 'ivan.kovalenko@example.com',
          password: hashedPassword,
          phone: '123456789',
          locationId: 1,
        });
        await this.userRepository.save(newUser);
        this.logger.log('User data seeded successfully.');
      }

      const organizationExists = await this.hasDataInTable('organization');
      if (!organizationExists) {
        this.logger.log('Seeding organization data...');
        const newOrganization = this.organizationRepository.create({
          name: 'Назва організації',
          userId: 1,
        });
        await this.organizationRepository.save(newOrganization);
        this.logger.log('Organization data seeded successfully.');
      }

      const animalExists = await this.hasDataInTable('animal');
      if (!animalExists) {
        this.logger.log('Seeding animal data...');
        await this.animalSeeder.run();
        this.logger.log('Animal data seeded successfully.');
      }

      const animalImageExists = await this.hasDataInTable('animalImage');
      if (!animalImageExists) {
        this.logger.log('Seeding animal image data...');
        await this.animalImageSeeder.seed();
        this.logger.log('Animal image data seeded successfully.');
      }

      const favoriteExists = await this.hasDataInTable('favorite');
      if (!favoriteExists) {
        this.logger.log('Seeding favorite data...');
        const newFavorite = this.favoriteRepository.create({
          userId: 1,
          animalId: 1,
          favorite: true,
        });
        await this.favoriteRepository.save(newFavorite);
        this.logger.log('Favorite data seeded successfully.');
      }

      this.logger.log('Seeding process completed successfully.');
    } catch (error) {
      this.logger.error('Seeding process failed.', error.stack);
      throw error;
    }
  }
}
