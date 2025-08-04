import { Injectable, Logger } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, Profile } from 'passport-google-oauth20';
import { AuthService } from './auth.service';
import { Request, Response } from 'express';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
  private readonly logger = new Logger(GoogleStrategy.name);
  constructor(
    private readonly configService: ConfigService,
    private readonly authService: AuthService,
  ) {
    super({
      clientID: configService.get<string>('GOOGLE_APP_ID'),
      clientSecret: configService.get<string>('GOOGLE_APP_SECRET'),
      callbackURL: 'http://localhost:8000/api/auth/google/redirect',
      scope: ['email', 'profile'],
      passReqToCallback: true,
    });
  }

  async validate(
    req: Request,
    accessToken: string,
    refreshToken: string,
    profile: Profile,
  ): Promise<any> {
    this.logger.log(`Validating Facebook user: ${profile.id}`);
    this.logger.debug(`Profile data: ${JSON.stringify(profile)}`);

    const res: Response = req.res;

    const { user, token } = await this.authService.findOrCreateUserByProvider(
      profile,
      'google',
      res,
    );
    this.logger.log(`User found or created with ID: ${user.id}`);

    return {
      user,
      token,
    };
  }
}
