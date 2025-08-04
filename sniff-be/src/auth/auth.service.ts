import {
  Injectable,
  ConflictException,
  NotFoundException,
  Logger,
  UnauthorizedException,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { User } from '../repository/User.entity';
import { Location } from '../repository/Location.entity';
import { Organization } from '../repository/Organization.entity';
import {
  CredentialResponse,
  IUserRequest,
  IUserResponse,
} from '../types/interface';
import { JwtService } from '@nestjs/jwt';
import { instanceToPlain } from 'class-transformer';
import { Response } from 'express';
import { Provider } from '../repository/Provider.entity';
import { EmailService } from '../email/email.service';

@Injectable()
export class AuthService {
  private readonly saltRounds = 5;
  private readonly logger = new Logger(AuthService.name);
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly jwtService: JwtService,
    @InjectRepository(Location)
    private readonly locationRepository: Repository<Location>,
    @InjectRepository(Organization)
    private readonly organizationRepository: Repository<Organization>,
    private readonly dataSource: DataSource,
    @InjectRepository(Provider)
    private readonly providerRepository: Repository<Provider>,
    private readonly emailService: EmailService,
  ) {}

  async generateJwt(user: any) {
    this.logger.log(user.email, user.id, user.firstName, user.lastName);
    const payload = {
      email: user.email,
      userId: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
    };
    return this.jwtService.sign(payload);
  }

  async hashPassword(password: string): Promise<string> {
    this.logger.log('Starting password hashing process...');
    try {
      if (!password || typeof password !== 'string') {
        this.logger.error('Invalid password provided for hashing');
        throw new Error('Invalid password');
      }

      this.logger.log(`Password received for hashing: ${password}`);
      const salt = await bcrypt.genSalt(this.saltRounds);
      this.logger.log('Password hashed successfully');

      return bcrypt.hash(password, parseInt(salt));
    } catch (error) {
      this.logger.error('Error during password hashing process', error.stack);
      throw error;
    }
  }

  async comparePasswords(
    password: string,
    hashedPassword: string,
  ): Promise<boolean> {
    return bcrypt.compare(password, hashedPassword);
  }

  async signup(data: IUserRequest, res: Response): Promise<IUserResponse> {
    const {
      firstName,
      lastName,
      email,
      password,
      organization,
      phone,
      location,
    } = data;

    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.startTransaction();
    try {
      this.logger.log('Starting signup process...');

      const existingUser = await queryRunner.manager.findOne(User, {
        where: { email },
      });

      if (existingUser) {
        this.logger.warn(`User with email: ${email} already exists.`);
        throw new ConflictException('Ця поштова адреса вже зайнята.');
      }
      this.logger.log(`No existing user found for email: ${email}`);

      const hashedPassword = await this.hashPassword(password);
      this.logger.log(`Password hashed successfully for email: ${email}`);

      let locationEntity = await queryRunner.manager.findOne(Location, {
        where: { city: location },
      });

      if (!locationEntity) {
        this.logger.log(`Creating new location entity for city: ${location}`);
        locationEntity = queryRunner.manager.create(Location, {
          city: location,
        });
        await queryRunner.manager.save(Location, locationEntity);
        this.logger.log(`Location entity saved: ${locationEntity.id}`);
      } else {
        this.logger.log(`Location entity found: ${locationEntity.id}`);
      }

      const newUser = queryRunner.manager.create(User, {
        firstName,
        lastName,
        email,
        password: hashedPassword,
        phone,
        location: locationEntity,
      });

      await queryRunner.manager.save(User, newUser);
      this.logger.log(`New user created and saved: ${newUser}`);

      let organizationEntity = null;
      if (organization) {
        organizationEntity = await queryRunner.manager.findOne(Organization, {
          where: { name: organization },
        });

        if (!organizationEntity) {
          this.logger.log(`Creating new organization: ${organization}`);
          organizationEntity = queryRunner.manager.create(Organization, {
            name: organization,
            user: newUser,
          });
          await queryRunner.manager.save(Organization, organizationEntity);
          this.logger.log(`Organization created: ${organizationEntity.id}`);
        } else {
          this.logger.log(
            `Organization already exists. Assigning to user: ${newUser}`,
          );
          organizationEntity.user = newUser;
          await queryRunner.manager.save(Organization, organizationEntity);
        }
      }

      const token = await this.generateJwt(newUser);
      this.logger.log(`JWT token generated for user: ${newUser}`);
      res.cookie('token', token, {
        httpOnly: false,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 1000 * 60 * 60 * 24 * 7,
      });
      await queryRunner.commitTransaction();
      this.logger.log('Transaction committed successfully.');

      if (newUser && newUser.password) {
        delete newUser.password;
      }

      const organizationData = organizationEntity
        ? {
            id: organizationEntity.id,
            userId: organizationEntity.userId,
            name: organizationEntity.name,
            createdAt: organizationEntity.createdAt,
            updatedAt: organizationEntity.updatedAt,
          }
        : null;

      this.logger.log(`Signup process completed for user: ${newUser}`);
      await this.emailService.sendEmailConfirmation(email, token);
      return {
        ...newUser,
        organizations: organizationData ? [organizationData] : [],
      };
    } catch (error) {
      this.logger.error(
        `Error during signup process: ${error.message}`,
        error.stack,
      );
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
      this.logger.log('QueryRunner released.');
    }
  }

  async signin(data: IUserRequest, res: Response): Promise<IUserResponse> {
    const { email, password } = data;

    try {
      const existingUser = await this.userRepository.findOne({
        where: { email },
        relations: ['location', 'organizations'],
      });

      if (!existingUser) {
        this.logger.warn(`User with email: ${email} not found`);
        throw new NotFoundException('Користувача з цією поштою не має в базі');
      }
      const isPasswordValid = await this.comparePasswords(
        password,
        existingUser.password,
      );

      if (!isPasswordValid) {
        this.logger.warn(`Invalid credentials for email: ${email}`);
        throw new UnauthorizedException('Невірний логін або пароль');
      }

      const safeUser = instanceToPlain(existingUser);
      const token = await this.generateJwt(existingUser);

      if (safeUser && safeUser.password) {
        delete safeUser.password;
      }
      res.cookie('token', token, {
        httpOnly: false,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 1000 * 60 * 60 * 24 * 7,
      });

      return {
        id: safeUser.id,
        firstName: safeUser.firstName,
        lastName: safeUser.lastName,
        email: safeUser.email,
        locationId: safeUser.locationId,
        phone: safeUser.phone,
        location: safeUser.location,
        organizations: safeUser.organizations || [],
        createdAt: safeUser.createdAt,
        updatedAt: safeUser.updatedAt,
      };
    } catch (error) {
      this.logger.error(`Error signing in user: ${error.message}`);
      throw error;
    }
  }

  async logout(res: Response): Promise<Record<string, string>> {
    try {
      res.clearCookie('access_token');
      res.clearCookie('refresh_token');
      return { message: 'Successfully logged out' };
    } catch (error) {
      this.logger.error(`Error during logout: ${error.message}`);
      throw new Error('Error during logout: ' + error.message);
    }
  }

  async validateUser(userId: number): Promise<User> {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('Користувача з цією поштою не має в базі');
    }
    return user;
  }

  async findOrCreateUserByProvider(
    profile: any,
    providerName: string,
    res: any,
  ): Promise<CredentialResponse> {
    const { id, emails, name } = profile;

    let provider = await this.providerRepository.findOne({
      where: { externalProviderId: id, name: providerName },
    });

    if (!provider) {
      this.logger.log(
        `Creating new provider entry for ${providerName} ID: ${id}`,
      );
      provider = this.providerRepository.create({
        name: providerName,
        externalProviderId: id,
      });
      await this.providerRepository.save(provider);
    }

    let user = await this.userRepository.findOne({
      where: { provider: { id: provider.id } },
      relations: ['provider'],
    });

    if (!user) {
      this.logger.log(
        `Creating new user with ${providerName} provider ID: ${id}`,
      );
      user = this.userRepository.create({
        firstName: name?.givenName || null,
        lastName: name?.familyName || null,
        email: emails?.[0]?.value || null,
        password: null,
        providerId: provider.id,
        provider,
        isEmailConfirmed: true,
      });
      this.logger.log(`Saving user: ${JSON.stringify(user)}`);
      await this.userRepository.save(user);
    }

    const token = await this.generateJwt(user);
    this.logger.log(`Generated JWT token for user ID: ${user?.id}`);

    res.cookie('token', token, {
      httpOnly: false,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 1000 * 60 * 60 * 24 * 7,
    });

    return {
      token,
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        locationId: user.locationId,
        phone: user.phone,
        provider: user.provider,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    };
  }
  async confirmEmail(authHeader: string): Promise<User> {
    try {
      const token = authHeader?.replace('Bearer ', '');
      if (!token) {
        throw new HttpException('Токен не надано', HttpStatus.BAD_REQUEST);
      }
      this.logger.log(`Token received for verification: ${token}`);

      const decoded = this.jwtService.verify(token, {
        secret: process.env.JWT_SECRET,
      });
      const userId = decoded.userId;

      this.logger.log(`Decoded token. User ID: ${userId}`);

      const user = await this.userRepository.findOne({ where: { id: userId } });
      if (!user) {
        this.logger.warn(`User with ID ${userId} not found.`);
        throw new NotFoundException('User not found');
      }

      user.isEmailConfirmed = true;
      await this.userRepository.save(user);

      this.logger.log(
        `Email successfully confirmed for user with ID: ${userId}`,
      );
      delete user.password;
      return user;
    } catch (error) {
      if (error.name === 'JsonWebTokenError') {
        this.logger.error('Invalid or expired token');
        throw new UnauthorizedException('Invalid or expired token');
      }
      this.logger.error('Error during email confirmation', error.stack);
      throw error;
    }
  }
}
