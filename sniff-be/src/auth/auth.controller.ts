import {
  Body,
  ConflictException,
  Controller,
  HttpCode,
  HttpStatus,
  Logger,
  Post,
  Res,
  Get,
  UnauthorizedException,
  NotFoundException,
  Req,
  UseGuards,
  HttpException,
  Headers,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AuthService } from './auth.service';
import { CredentialResponse, IUserRequest } from '../types/interface';
import { Response, Request } from 'express';
import { AuthGuard } from '@nestjs/passport';

@Controller('/api/auth')
export class AuthController {
  private readonly logger = new Logger(AuthController.name);
  private readonly configService: ConfigService;
  constructor(private readonly authService: AuthService) {}

  @Post('/signup')
  @HttpCode(HttpStatus.OK)
  async signup(
    @Body() body: IUserRequest,
    @Res({ passthrough: true }) res: Response,
  ) {
    this.logger.log('Signup request received');

    try {
      const user = await this.authService.signup(body, res);

      this.logger.log(`User ${user.email} successfully signed up`);

      return user;
    } catch (error) {
      if (error instanceof ConflictException) {
        this.logger.warn(`Signup conflict: ${error.message}`);
        res.status(HttpStatus.CONFLICT).json({
          message: error.message,
        });
      } else {
        this.logger.error(`Signup error: ${error.message}`, error.stack);
        res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
          message: 'Server error',
        });
      }
    }
  }

  @Post('/signin')
  @HttpCode(HttpStatus.OK)
  async signin(
    @Body() body: IUserRequest,
    @Res({ passthrough: true }) res: Response,
  ) {
    this.logger.log('Signin request received');

    try {
      const user = await this.authService.signin(body, res);

      this.logger.log(`User ${user.email} successfully signed in`);
      return user;
    } catch (error) {
      if (error instanceof NotFoundException) {
        this.logger.warn(`Signin not found: ${error.message}`);
        res.status(HttpStatus.NOT_FOUND).json({
          message: error.message,
        });
      } else if (error instanceof UnauthorizedException) {
        this.logger.warn(`Unauthorized signin attempt: ${error.message}`);
        res.status(HttpStatus.UNAUTHORIZED).json({
          message: error.message,
        });
      } else {
        this.logger.error(`Signin error: ${error.message}`, error.stack);
        res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
          message: 'Server error',
        });
      }
    }
  }

  @Get('/logout')
  @HttpCode(HttpStatus.OK)
  async logout(@Res({ passthrough: true }) res: Response) {
    try {
      const result = await this.authService.logout(res);
      return result;
    } catch (error) {
      this.logger.error(`Logout error: ${error.message}`, error.stack);
      res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        message: 'Server error during logout',
      });
    }
  }

  @Get('/facebook')
  @UseGuards(AuthGuard('facebook'))
  async facebookLogin(): Promise<any> {
    this.logger.log('Redirecting user to Facebook login...');
    return HttpStatus.OK;
  }

  @Get('/facebook/redirect')
  @UseGuards(AuthGuard('facebook'))
  async facebookLoginRedirect(
    @Req() req: Request,
    @Res() res: Response,
  ): Promise<any> {
    try {
      this.logger.log('Facebook signup callback received');

      const credentialResponse = req.user as CredentialResponse;

      const { user, token } = credentialResponse;

      this.logger.log(`User authenticated: ${user.email}`);
      this.logger.debug(`Token generated: ${token}`);

      this.logger.log(`User authenticated. Redirecting to ${process.env.URL}`);
      res.redirect(process.env.URL);
    } catch (error) {
      this.logger.error(`Facebook login error: ${error.message}`, error.stack);
      res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        message: 'Facebook login error',
      });
    }
  }
  @Get('/google')
  @UseGuards(AuthGuard('google'))
  async googleLogin(): Promise<any> {
    this.logger.log('Redirecting user to Google login...');
    return HttpStatus.OK;
  }

  @Get('/google/redirect')
  @UseGuards(AuthGuard('google'))
  async googleLoginRedirect(
    @Req() req: Request,
    @Res() res: Response,
  ): Promise<any> {
    try {
      this.logger.log('Google signup callback received');

      const credentialResponse = req.user as CredentialResponse;

      const { user, token } = credentialResponse;

      this.logger.log(`User authenticated: ${user.email}`);
      this.logger.debug(`Token generated: ${token}`);

      this.logger.log(`User authenticated. Redirecting to ${process.env.URL}`);
      res.redirect(process.env.URL);
    } catch (error) {
      this.logger.error(`Google login error: ${error.message}`, error.stack);
      res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        message: 'Google login error',
      });
    }
  }
  @Get('confirm-email')
  async confirmEmail(@Headers('authorization') authHeader: string) {
    try {
      this.logger.log(`Отримано запит на підтвердження email.`);
      const result = await this.authService.confirmEmail(authHeader);
      this.logger.log('Процес підтвердження email успішно завершено.');
      return result;
    } catch (error) {
      this.logger.error(
        'Помилка під час запиту на підтвердження email.',
        error.stack,
      );
      throw new HttpException(
        'Недійсний або прострочений токен',
        HttpStatus.BAD_REQUEST,
      );
    }
  }
}
