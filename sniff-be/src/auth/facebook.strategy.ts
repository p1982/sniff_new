import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, Profile } from 'passport-facebook';
import { AuthService } from './auth.service';
import { Request, Response } from 'express';

@Injectable()
export class FacebookStrategy extends PassportStrategy(Strategy, 'facebook') {
  private readonly logger = new Logger(FacebookStrategy.name);
  constructor(
    private readonly configService: ConfigService,
    private readonly authService: AuthService,
  ) {
    super({
      clientID: configService.get<string>('FACEBOOK_APP_ID'),
      clientSecret: configService.get<string>('FACEBOOK_APP_SECRET'),
      callbackURL: 'http://localhost:8000/api/auth/facebook/redirect',
      profileFields: ['id', 'name', 'email'],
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
      'facebook',
      res,
    );
    this.logger.log(`User found or created with ID: ${user.id}`);

    return {
      user,
      token,
    };
  }
}
