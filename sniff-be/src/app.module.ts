import { Module } from '@nestjs/common';
import { CacheModule } from '@nestjs/cache-manager';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import configuration from './config/configuration';
import { SeedModule } from './seed/seed.module';
import { AnimalController } from './animal/animal.controller';
import { AnimalModule } from './animal/animal.module';
import { HealthModule } from './health/health.module';
import { DatabaseModule } from './database/database.module';
import { UserModule } from './user/user.module';
import { EmailModule } from './email/email.module';
import { LocationModule } from './location/location.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
      envFilePath: '.env',
    }),
    CacheModule.register({
      ttl: 600000,
      max: 100,
      isGlobal: true,
    }),
    DatabaseModule,
    SeedModule,
    AnimalModule,
    HealthModule,
    UserModule,
    EmailModule,
    LocationModule,
  ],
  controllers: [AppController, AnimalController],
  providers: [AppService],
})
export class AppModule {}
