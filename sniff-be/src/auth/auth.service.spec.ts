import { Test, TestingModule } from '@nestjs/testing';
import {
  ConflictException,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { getRepositoryToken } from '@nestjs/typeorm';
import { DataSource, DeepPartial, Repository } from 'typeorm';
import { AuthService } from './auth.service';
import { User } from '../repository/User.entity';
import { Location } from '../repository/Location.entity';
import { Organization } from '../repository/Organization.entity';
import { Provider } from '../repository/Provider.entity';
import { Response } from 'express';
import { EmailService } from '../email/email.service';

describe('AuthService', () => {
  let authService: AuthService;
  let mockResponse: Response;
  let dataSource: DataSource;

  const signupData = {
    firstName: 'John',
    lastName: 'Doe',
    email: 'test@example.com',
    password: 'password123',
    phone: '1234567890',
    location: 'City',
    organization: 'Company',
  };

  const signinData = {
    email: 'test@example.com',
    password: 'password123',
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: getRepositoryToken(Provider),
          useValue: {
            findOne: jest.fn(),
            create: jest.fn(),
            save: jest.fn(),
          },
        },
        {
          provide: getRepositoryToken(User),
          useValue: {
            findOne: jest.fn(),
            create: jest.fn(),
            save: jest.fn(),
          },
        },
        {
          provide: getRepositoryToken(Location),
          useClass: Repository,
        },
        {
          provide: getRepositoryToken(Organization),
          useClass: Repository,
        },
        {
          provide: JwtService,
          useValue: {
            sign: jest.fn().mockReturnValue('mock-jwt-token'),
            verify: jest.fn().mockImplementation((token) => {
              if (token === 'valid-token') return { userId: 1 };
              throw new Error('Invalid token');
            }),
          },
        },
        {
          provide: DataSource,
          useValue: {
            createQueryRunner: jest.fn().mockReturnValue({
              startTransaction: jest.fn(),
              commitTransaction: jest.fn(),
              rollbackTransaction: jest.fn(),
              release: jest.fn(),
              manager: {
                findOne: jest.fn(),
                create: jest.fn(),
                save: jest.fn(),
              },
            }),
          },
        },
        {
          provide: EmailService,
          useValue: {
            sendEmailConfirmation: jest.fn(),
          },
        },
      ],
    }).compile();

    authService = module.get<AuthService>(AuthService);
    dataSource = module.get<DataSource>(DataSource);
    jest.clearAllMocks();
    mockResponse = {
      cookie: jest.fn(),
      clearCookie: jest.fn(),
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    } as unknown as Response;

    process.env.JWT_SECRET = 'test-secret'; // Mock environment variable
  });

  describe('signup', () => {
    it('should create a new user with a hashed password and return a token', async () => {
      const queryRunnerMock = dataSource.createQueryRunner();

      jest
        .spyOn(queryRunnerMock.manager, 'findOne')
        .mockImplementation(async (entity, options: any) => {
          if (entity === User && options.where.email === signupData.email)
            return null;
          if (entity === Location && options.where.city === signupData.location)
            return { id: 1, city: 'City' };
          return null;
        });

      jest
        .spyOn(authService, 'hashPassword')
        .mockResolvedValue('hashedPassword');

      jest
        .spyOn(queryRunnerMock.manager, 'create')
        .mockImplementation((entity, data) => {
          if (entity === User) return { ...data, id: 1 };
          if (entity === Location) return { ...data, id: 1 };
          if (entity === Organization) return { ...data, id: 1 };
          return data;
        });

      jest
        .spyOn(queryRunnerMock.manager, 'save')
        .mockImplementation(async (data) => data);

      const result = await authService.signup(signupData, mockResponse);

      expect(mockResponse.cookie).toHaveBeenCalledWith(
        'token',
        'mock-jwt-token',
        expect.objectContaining({ httpOnly: false }),
      );
      expect(result.email).toEqual(signupData.email);
    });

    it('should throw ConflictException if the user already exists', async () => {
      const queryRunnerMock = dataSource.createQueryRunner();

      jest
        .spyOn(queryRunnerMock.manager, 'findOne')
        .mockImplementation(async (entity, options: any) => {
          if (entity === User && options.where.email === signupData.email)
            return { id: 1 };
          return null;
        });

      await expect(
        authService.signup(signupData, mockResponse),
      ).rejects.toThrow(ConflictException);
    });
  });

  describe('signin', () => {
    it('should return a token and user data if credentials are valid', async () => {
      jest.spyOn(authService['userRepository'], 'findOne').mockResolvedValue({
        id: 1,
        email: signinData.email,
        password: await authService.hashPassword(signinData.password),
        firstName: 'John',
        lastName: 'Doe',
        locationId: 1,
        phone: '1234567890',
        location: {
          id: 1,
          city: 'City',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        organizations: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      } as unknown as User);

      jest.spyOn(authService, 'comparePasswords').mockResolvedValue(true);

      const result = await authService.signin(signinData, mockResponse);

      expect(mockResponse.cookie).toHaveBeenCalledWith(
        'token',
        'mock-jwt-token',
        expect.objectContaining({ httpOnly: false }),
      );
      expect(result.email).toEqual(signinData.email);
    });

    it('should throw NotFoundException if user does not exist', async () => {
      jest
        .spyOn(authService['userRepository'], 'findOne')
        .mockResolvedValue(null);

      await expect(
        authService.signin(signinData, mockResponse),
      ).rejects.toThrow(NotFoundException);
    });

    it('should throw UnauthorizedException if password is invalid', async () => {
      const mockUser: User = {
        id: 1,
        email: signinData.email,
        password: 'hashedPassword',
        firstName: 'John',
        lastName: 'Doe',
        locationId: 1,
        providerId: 1,
        isEmailConfirmed: false,
        phone: '1234567890',
        createdAt: new Date(),
        updatedAt: new Date(),
        location: null,
        organizations: [],
        provider: null,
      };

      jest
        .spyOn(authService['userRepository'], 'findOne')
        .mockResolvedValue(mockUser);
      jest.spyOn(authService, 'comparePasswords').mockResolvedValue(false);

      await expect(
        authService.signin(signinData, mockResponse),
      ).rejects.toThrow(UnauthorizedException);
    });
  });

  describe('logout', () => {
    it('should clear cookies and return a success message', async () => {
      const result = await authService.logout(mockResponse);

      expect(mockResponse.clearCookie).toHaveBeenCalledWith('access_token');
      expect(mockResponse.clearCookie).toHaveBeenCalledWith('refresh_token');
      expect(result.message).toEqual('Successfully logged out');
    });
    it('should throw an error if clearing cookies fails', async () => {
      const mockResponse = {
        clearCookie: jest.fn().mockImplementation(() => {
          throw new Error('Failed to clear cookies');
        }),
      } as unknown as Response;
      await expect(authService.logout(mockResponse)).rejects.toThrow(
        'Error during logout: Failed to clear cookies',
      );
    });
  });

  describe('findOrCreateUserByFacebook', () => {
    it('should create a new user with Facebook profile data', async () => {
      jest
        .spyOn(authService['providerRepository'], 'findOne')
        .mockResolvedValue(null);

      jest
        .spyOn(authService['providerRepository'], 'create')
        .mockImplementation((data: DeepPartial<Provider>) => {
          return {
            id: 1,
            name: data.name ?? 'facebook',
            externalProviderId: data.externalProviderId ?? 'mock-external-id',
            user: data.user ?? null,
            createdAt: new Date(),
            updatedAt: new Date(),
          } as Provider;
        });

      jest
        .spyOn(authService['providerRepository'], 'save')
        .mockImplementation(async (data: DeepPartial<Provider>) => {
          return {
            id: 1,
            ...data,
            createdAt: new Date(),
            updatedAt: new Date(),
          } as Provider;
        });

      jest
        .spyOn(authService['userRepository'], 'findOne')
        .mockResolvedValue(null);

      jest
        .spyOn(authService['userRepository'], 'create')
        .mockImplementation((data: DeepPartial<User>) => {
          return {
            ...data,
            id: 1,
            firstName: data.firstName || 'John',
            lastName: data.lastName || 'Doe',
            email: data.email || 'test@example.com',
            password: null,
            providerId: data.providerId || 1,
            organizations: data.organizations || [],
            location: data.location || { id: 1, city: 'Test City' },
            provider: data.provider || {
              id: 1,
              name: 'facebook',
              externalProviderId: '12345',
            },
            createdAt: new Date(),
            updatedAt: new Date(),
          } as User;
        });

      jest.spyOn(authService['userRepository'], 'save').mockImplementation(
        async (data: DeepPartial<User>) =>
          ({
            ...data,
            id: 1,
            createdAt: new Date(),
            updatedAt: new Date(),
          }) as User,
      );

      jest
        .spyOn(authService, 'generateJwt')
        .mockResolvedValue('mock-jwt-token');

      const result = await authService.findOrCreateUserByProvider(
        {
          id: '12345',
          emails: [{ value: 'test@example.com' }],
          name: { givenName: 'John', familyName: 'Doe' },
        },
        'facebook',
        mockResponse,
      );

      expect(mockResponse.cookie).toHaveBeenCalledWith(
        'token',
        'mock-jwt-token',
        expect.objectContaining({ httpOnly: false }),
      );
      expect(result.user.email).toEqual('test@example.com');
      expect(result.token).toEqual('mock-jwt-token');
    });
  });

  describe('confirmEmail', () => {
    it('should confirm email if the token is valid', async () => {
      jest.spyOn(authService['jwtService'], 'verify').mockReturnValue({
        userId: 1,
      });

      jest.spyOn(authService['userRepository'], 'findOne').mockResolvedValue({
        id: 1,
        email: 'test@example.com',
        isEmailConfirmed: false,
      } as User);

      jest.spyOn(authService['userRepository'], 'save').mockImplementation(
        async (user) =>
          ({
            ...user,
            isEmailConfirmed: true,
          }) as User,
      );

      const result = await authService.confirmEmail('valid-token');

      expect(result.isEmailConfirmed).toBe(true);
      expect(result.email).toBe('test@example.com');
    });

    it('should throw NotFoundException if the user is not found', async () => {
      jest
        .spyOn(authService['jwtService'], 'verify')
        .mockImplementation(() => ({
          userId: 1,
        }));

      jest
        .spyOn(authService['userRepository'], 'findOne')
        .mockResolvedValue(null);

      await expect(authService.confirmEmail('valid-token')).rejects.toThrow(
        NotFoundException,
      );
    });

    it('should throw UnauthorizedException if the token is invalid', async () => {
      jest.spyOn(authService['jwtService'], 'verify').mockImplementation(() => {
        throw { name: 'JsonWebTokenError' };
      });

      await expect(authService.confirmEmail('invalid-token')).rejects.toThrow(
        UnauthorizedException,
      );
    });
  });
  describe('findOrCreateUserByGoogle', () => {
    it('should create a new user with Google profile data', async () => {
      jest
        .spyOn(authService['providerRepository'], 'findOne')
        .mockResolvedValue(null);

      jest
        .spyOn(authService['providerRepository'], 'create')
        .mockImplementation((data: DeepPartial<Provider>) => {
          return {
            id: 1,
            name: data.name ?? 'google',
            externalProviderId: data.externalProviderId ?? 'mock-external-id',
            user: data.user ?? null,
            createdAt: new Date(),
            updatedAt: new Date(),
          } as Provider;
        });

      jest
        .spyOn(authService['providerRepository'], 'save')
        .mockImplementation(async (data: DeepPartial<Provider>) => {
          return {
            id: 1,
            ...data,
            createdAt: new Date(),
            updatedAt: new Date(),
          } as Provider;
        });

      jest
        .spyOn(authService['userRepository'], 'findOne')
        .mockResolvedValue(null);

      jest
        .spyOn(authService['userRepository'], 'create')
        .mockImplementation((data: DeepPartial<User>) => {
          return {
            ...data,
            id: 1,
            firstName: data.firstName || 'Jane',
            lastName: data.lastName || 'Smith',
            email: data.email || 'google@example.com',
            password: null,
            providerId: data.providerId || 1,
            organizations: data.organizations || [],
            location: data.location || { id: 1, city: 'Google City' },
            provider: data.provider || {
              id: 1,
              name: 'google',
              externalProviderId: '67890',
            },
            createdAt: new Date(),
            updatedAt: new Date(),
          } as User;
        });

      jest.spyOn(authService['userRepository'], 'save').mockImplementation(
        async (data: DeepPartial<User>) =>
          ({
            ...data,
            id: 1,
            createdAt: new Date(),
            updatedAt: new Date(),
          }) as User,
      );

      jest
        .spyOn(authService, 'generateJwt')
        .mockResolvedValue('mock-jwt-token');

      const result = await authService.findOrCreateUserByProvider(
        {
          id: '67890',
          emails: [{ value: 'google@example.com' }],
          name: { givenName: 'Jane', familyName: 'Smith' },
        },
        'google',
        mockResponse,
      );

      expect(mockResponse.cookie).toHaveBeenCalledWith(
        'token',
        'mock-jwt-token',
        expect.objectContaining({ httpOnly: false }),
      );
      expect(result.user.email).toEqual('google@example.com');
      expect(result.token).toEqual('mock-jwt-token');
    });
  });
});
