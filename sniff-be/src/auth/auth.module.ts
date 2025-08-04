import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { User } from '../repository/User.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtStrategy } from './jwt.strategy';
import { Organization } from '../repository/Organization.entity';
import { Location } from '../repository/Location.entity';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { createValidationMiddleware } from '../middleware/validation.middleware';
import { userSchema } from '../schemas/signup.schema';
import { FacebookStrategy } from './facebook.strategy';
import { Provider } from '../repository/Provider.entity';
import { GoogleStrategy } from './google.strategy';
import { EmailModule } from '../email/email.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'),
        signOptions: { expiresIn: '1h' },
      }),
    }),
    TypeOrmModule.forFeature([User, Location, Organization, Provider]),
    EmailModule,
  ],
  providers: [AuthService, JwtStrategy, FacebookStrategy, GoogleStrategy],
  controllers: [AuthController],
  exports: [AuthService, JwtStrategy, PassportModule],
})
export class AuthModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(createValidationMiddleware(userSchema))
      .forRoutes('auth/signup');
  }
}
