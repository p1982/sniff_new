import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Logger,
  Req,
} from '@nestjs/common';
import { CredentialResponse } from '../types/interface';
import { Request } from 'express';

@Controller('/api/user')
export class UserController {
  private readonly logger = new Logger(UserController.name);

  @Get()
  @HttpCode(HttpStatus.OK)
  getUser(@Req() req: Request) {
    this.logger.log('Received request to fetch user.');

    const credentialResponse: CredentialResponse =
      req.user as CredentialResponse;

    if (credentialResponse) {
      this.logger.log(
        `User fetched successfully: ${JSON.stringify(credentialResponse)}`,
      );
      return credentialResponse;
    } else {
      this.logger.warn('No user data found in the request.');
      return { message: 'User not found' };
    }
  }
}
