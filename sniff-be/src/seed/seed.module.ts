import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SeedService } from './seed.service';
import { User } from '../repository/User.entity';
import { Organization } from '../repository/Organization.entity';
import { Animal } from '../repository/Animal.entity';
import { Location } from '../repository/Location.entity';
import { AnimalImage } from '../repository/AnimalImage.entity';
import { Favorite } from '../repository/Favorite.entity';
import { AuthModule } from '../auth/auth.module';
import { AnimalSeeder } from './animal.seed';
import { AnimalModule } from '../animal/animal.module';
import { LocationSeeder } from './location.seed';
import { AnimalImageSeeder } from './animalImage.seed';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      User,
      Organization,
      Location,
      Animal,
      AnimalImage,
      Favorite,
    ]),
    AuthModule,
    AnimalModule,
  ],
  providers: [SeedService, AnimalSeeder, LocationSeeder, AnimalImageSeeder],
  exports: [SeedService],
})
export class SeedModule {}
