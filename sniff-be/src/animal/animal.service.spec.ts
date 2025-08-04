import { Test, TestingModule } from '@nestjs/testing';
import { AnimalService } from './animal.service';
import { Animal } from '../repository/Animal.entity';
import { AnimalImage } from '../repository/AnimalImage.entity';
import { Between, In, Repository } from 'typeorm';
import { getRepositoryToken } from '@nestjs/typeorm';
import { InternalServerErrorException } from '@nestjs/common';

describe('AnimalService', () => {
  let service: AnimalService;
  let animalRepository: Repository<Animal>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AnimalService,
        {
          provide: getRepositoryToken(Animal),
          useClass: Repository,
        },
        {
          provide: getRepositoryToken(AnimalImage),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<AnimalService>(AnimalService);
    animalRepository = module.get<Repository<Animal>>(
      getRepositoryToken(Animal),
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    const mockAnimals = [
      { id: 1, name: 'Dog', createdAt: new Date('2023-01-15') },
    ];
    it('should return a list of animals with total count and pagination info', async () => {
      const mockAnimals = [
        { id: 1, name: 'Dog', createdAt: new Date() },
        { id: 2, name: 'Cat', createdAt: new Date() },
      ];
      jest
        .spyOn(animalRepository, 'findAndCount')
        .mockResolvedValueOnce([mockAnimals as Animal[], 2]);

      const result = await service.findAll([], {}, 1, 2);

      expect(result).toEqual({
        animals: mockAnimals,
        total: 2,
        page: 1,
        limit: 2,
      });
      expect(animalRepository.findAndCount).toHaveBeenCalledWith({
        where: {},
        relations: ['images', 'location'],
        order: {},
        take: 2,
        skip: 0,
      });
    });

    it('should handle errors gracefully', async () => {
      jest
        .spyOn(animalRepository, 'findAndCount')
        .mockRejectedValueOnce(new Error('Database error'));

      await expect(service.findAll([], {}, 1, 2)).rejects.toThrow(
        InternalServerErrorException,
      );
    });

    it('should apply pagination, sorting, and filters correctly', async () => {
      const mockAnimals = [
        { id: 1, name: 'Animal 1', color: 'Black', createdAt: new Date() },
        { id: 2, name: 'Animal 2', color: 'White', createdAt: new Date() },
      ];
      const mockTotal = 2;

      jest
        .spyOn(animalRepository, 'findAndCount')
        .mockResolvedValueOnce([mockAnimals as Animal[], mockTotal]);

      const sortField = 'createdAt';
      const sortOrder: 'DESC' | 'ASC' = 'DESC';
      const sort = [{ field: sortField, order: sortOrder }];
      const filters = { name: 'Animal 1', color: ['Black', 'White'] };
      const page = 1;
      const limit = 10;

      const result = await service.findAll(sort, filters, page, limit);

      expect(animalRepository.findAndCount).toHaveBeenCalledWith({
        where: expect.objectContaining({
          name: 'Animal 1',
          color: In(['Black', 'White']),
        }),
        order: { createdAt: 'DESC' },
        take: limit,
        skip: (page - 1) * limit,
        relations: ['images', 'location'],
      });

      expect(result).toEqual({
        animals: mockAnimals,
        total: mockTotal,
        page,
        limit,
      });
    });

    it('should handle date range filtering correctly', async () => {
      const mockTotal = 1;

      jest
        .spyOn(animalRepository, 'findAndCount')
        .mockResolvedValueOnce([mockAnimals as Animal[], mockTotal]);

      const filters = { date: ['2023-01-01', '2023-01-31'] };

      const result = await service.findAll([], filters, 1, 10);

      expect(animalRepository.findAndCount).toHaveBeenCalledWith({
        where: expect.objectContaining({
          createdAt: Between(new Date('2023-01-01'), new Date('2023-01-31')),
        }),
        relations: ['images', 'location'],
        order: {},
        take: 10,
        skip: 0,
      });

      expect(result).toEqual({
        animals: mockAnimals,
        total: mockTotal,
        page: 1,
        limit: 10,
      });
    });

    it('should throw an InternalServerErrorException on repository error', async () => {
      jest
        .spyOn(animalRepository, 'findAndCount')
        .mockRejectedValue(new Error('Database error'));

      await expect(service.findAll([], {}, 1, 10)).rejects.toThrow(
        InternalServerErrorException,
      );

      expect(animalRepository.findAndCount).toHaveBeenCalled();
    });
  });

  describe('create', () => {
    it('should successfully create an animal', async () => {
      const mockAnimal = { name: 'Dog', age: 2 };
      const mockSavedAnimal = { id: 1, ...mockAnimal };

      jest
        .spyOn(animalRepository, 'create')
        .mockReturnValueOnce(mockSavedAnimal as Animal);
      jest
        .spyOn(animalRepository, 'save')
        .mockResolvedValueOnce(mockSavedAnimal as Animal);

      await service.create(mockAnimal);

      expect(animalRepository.create).toHaveBeenCalledWith(mockAnimal);
      expect(animalRepository.save).toHaveBeenCalledWith(mockSavedAnimal);
    });

    it('should handle errors during creation', async () => {
      jest.spyOn(animalRepository, 'create').mockImplementationOnce(() => {
        throw new Error('Create error');
      });

      await expect(service.create({ name: 'Dog' })).rejects.toThrow(
        InternalServerErrorException,
      );
    });
  });

  describe('deleteAllAnimals', () => {
    it('should delete all animals from the database', async () => {
      jest.spyOn(animalRepository, 'clear').mockResolvedValueOnce(undefined);

      await service.deleteAllAnimals();

      expect(animalRepository.clear).toHaveBeenCalled();
    });

    it('should handle errors during deletion', async () => {
      jest
        .spyOn(animalRepository, 'clear')
        .mockRejectedValueOnce(new Error('Delete error'));

      await expect(service.deleteAllAnimals()).rejects.toThrow(
        InternalServerErrorException,
      );
    });
  });
});
