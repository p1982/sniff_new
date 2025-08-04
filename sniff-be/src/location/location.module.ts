import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LocationController } from './location.controller';
import { LocationService } from './location.service';
import { Location } from '../repository/Location.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Location])],
  exports: [LocationService],
  controllers: [LocationController],
  providers: [LocationService],
})
export class LocationModule {}
