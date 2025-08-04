import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { IUserResponse } from '../types/interface';
import { User } from '../repository/User.entity';

@Injectable()
export class UserService {
  private readonly logger = new Logger(UserService.name);

  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async findUserById(userId: number): Promise<IUserResponse> {
    this.logger.log(`Searching for user with ID: ${userId}`);

    try {
      const user = await this.userRepository.findOne({
        where: { id: userId },
        relations: ['provider'],
      });

      if (!user) {
        this.logger.warn(`User with ID ${userId} not found`);
        return null;
      }

      this.logger.log(`User found: ${JSON.stringify(user)}`);

      return {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email || null,
        locationId: user.locationId || null,
        phone: user.phone || null,
        provider: user.provider || null,
        organizations: user.organizations || [],
        location: user.location || null,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      };
    } catch (error) {
      this.logger.error(
        `Error while searching for user with ID ${userId}`,
        error.stack,
      );
      throw error;
    }
  }
}
