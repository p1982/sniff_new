import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { UserService } from './user.service';
import { User } from '../repository/User.entity';
import { Logger } from '@nestjs/common';

describe('UserService', () => {
  let userService: UserService;
  let userRepositoryMock: jest.Mocked<any>;

  beforeEach(async () => {
    userRepositoryMock = {
      findOne: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UserService,
        {
          provide: getRepositoryToken(User),
          useValue: userRepositoryMock,
        },
        Logger,
      ],
    }).compile();

    userService = module.get<UserService>(UserService);
  });

  it('should return a user when user is found', async () => {
    const mockUser = {
      id: 1,
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      locationId: 123,
      phone: '123-456-7890',
      provider: { id: 2, name: 'Provider Name' },
      organizations: [],
      location: null,
      createdAt: new Date('2023-01-01T00:00:00Z'),
      updatedAt: new Date('2023-01-02T00:00:00Z'),
    };

    userRepositoryMock.findOne.mockResolvedValue(mockUser);

    const result = await userService.findUserById(1);

    expect(result).toEqual({
      id: 1,
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      locationId: 123,
      phone: '123-456-7890',
      provider: { id: 2, name: 'Provider Name' },
      organizations: [],
      location: null,
      createdAt: new Date('2023-01-01T00:00:00Z'),
      updatedAt: new Date('2023-01-02T00:00:00Z'),
    });

    expect(userRepositoryMock.findOne).toHaveBeenCalledWith({
      where: { id: 1 },
      relations: ['provider'],
    });
  });

  it('should return null fields for a user when fields are missing', async () => {
    const mockUser = {
      id: 2,
      firstName: 'Jane',
      lastName: 'Smith',
      email: null,
      locationId: null,
      phone: null,
      provider: null,
      organizations: [],
      location: null,
      createdAt: new Date('2023-01-01T00:00:00Z'),
      updatedAt: new Date('2023-01-02T00:00:00Z'),
    };

    userRepositoryMock.findOne.mockResolvedValue(mockUser);

    const result = await userService.findUserById(2);

    expect(result).toEqual({
      id: 2,
      firstName: 'Jane',
      lastName: 'Smith',
      email: null,
      locationId: null,
      phone: null,
      provider: null,
      organizations: [],
      location: null,
      createdAt: new Date('2023-01-01T00:00:00Z'),
      updatedAt: new Date('2023-01-02T00:00:00Z'),
    });
  });

  it('should log a warning when the user is not found', async () => {
    const loggerSpy = jest.spyOn(Logger.prototype, 'warn');
    userRepositoryMock.findOne.mockResolvedValue(null);

    await userService.findUserById(3);

    expect(userRepositoryMock.findOne).toHaveBeenCalledWith({
      where: { id: 3 },
      relations: ['provider'],
    });
    expect(loggerSpy).toHaveBeenCalledWith('User with ID 3 not found');
  });

  it('should log an error and throw when an exception occurs', async () => {
    const error = new Error('Database error');
    const loggerSpy = jest.spyOn(Logger.prototype, 'error');
    userRepositoryMock.findOne.mockRejectedValue(error);

    await expect(userService.findUserById(4)).rejects.toThrow(error);

    expect(userRepositoryMock.findOne).toHaveBeenCalledWith({
      where: { id: 4 },
      relations: ['provider'],
    });
    expect(loggerSpy).toHaveBeenCalledWith(
      'Error while searching for user with ID 4',
      error.stack,
    );
  });
});
