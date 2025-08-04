import {
  Injectable,
  NestMiddleware,
  UnauthorizedException,
  Logger,
} from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';
import { verify } from 'jsonwebtoken';
import { UserService } from '../user/user.service';

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  private readonly logger = new Logger(AuthMiddleware.name);

  constructor(private readonly userService: UserService) {}

  async use(req: Request, res: Response, next: NextFunction) {
    this.logger.log('Checking for token in cookies...');
    this.logger.log(`Token: ${JSON.stringify(req.cookies)}`);
    const token = req.cookies['token'];

    if (!token) {
      this.logger.warn('Token is missing in the request cookies.');
      throw new UnauthorizedException('токен відсутній');
    }

    try {
      this.logger.log('Verifying token...');
      const decoded = verify(token, process.env.JWT_SECRET) as {
        userId: number;
      };
      this.logger.log(`Verifying token: ${JSON.stringify(decoded)}`);
      if (!decoded || !decoded.userId) {
        this.logger.warn('Token verification failed: Invalid token payload.');
        throw new UnauthorizedException('некоректний токен');
      }

      this.logger.log(
        `Token verified successfully. User ID: ${decoded.userId}`,
      );

      const user = await this.userService.findUserById(decoded.userId);

      if (!user) {
        this.logger.warn(`User not found for ID: ${decoded.userId}`);
        throw new UnauthorizedException('користувач не знайден');
      }

      this.logger.log(`User found: ${user.id}. Adding user to request object.`);
      req['user'] = { user, token };

      next();
    } catch (error) {
      this.logger.error(`Authorization failed: ${error.message}`, error.stack);
      throw new UnauthorizedException('Authorization failed.');
    }
  }
}
