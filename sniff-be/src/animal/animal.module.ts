import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnimalController } from './animal.controller';
import { AnimalService } from './animal.service';
import { Animal } from '../repository/Animal.entity';
import { AnimalImage } from '../repository/AnimalImage.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Animal, AnimalImage])],
  exports: [AnimalService],
  controllers: [AnimalController],
  providers: [AnimalService],
})
export class AnimalModule {}
