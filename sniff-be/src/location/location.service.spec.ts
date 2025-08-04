import { Test, TestingModule } from '@nestjs/testing';
import { LocationService } from './location.service';
import { Location } from '../repository/Location.entity';
import { Repository } from 'typeorm';
import { InternalServerErrorException } from '@nestjs/common';
import { getRepositoryToken } from '@nestjs/typeorm';

describe('LocationService', () => {
  let service: LocationService;
  let locationRepository: Repository<Location>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        LocationService,
        {
          provide: getRepositoryToken(Location),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<LocationService>(LocationService);
    locationRepository = module.get<Repository<Location>>(
      getRepositoryToken(Location),
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return all locations', async () => {
      const mockLocations = [
        {
          id: 1,
          name: 'Location1',
          city: 'City1',
          animals: [],
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 2,
          name: 'Location2',
          city: 'City2',
          animals: [],
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];

      jest
        .spyOn(locationRepository, 'find')
        .mockResolvedValueOnce(mockLocations);

      const result = await service.findAll();

      expect(result).toEqual({ location: mockLocations });
      expect(locationRepository.find).toHaveBeenCalled();
    });

    it('should handle errors and throw InternalServerErrorException', async () => {
      jest
        .spyOn(locationRepository, 'find')
        .mockRejectedValueOnce(new Error('Database error'));

      await expect(service.findAll()).rejects.toThrow(
        InternalServerErrorException,
      );
      await expect(service.findAll()).rejects.toThrow(
        'Failed to fetch location.',
      );
    });
  });
});
