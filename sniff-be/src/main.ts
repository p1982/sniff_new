import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { SeedService } from './seed/seed.service';
import { CorsOptions } from '@nestjs/common/interfaces/external/cors-options.interface';
import { Logger } from '@nestjs/common';
import * as cookieParser from 'cookie-parser';

async function start() {
  const logger = new Logger('Bootstrap');
  try {
    logger.log('Starting Nest application...');

    const app = await NestFactory.create(AppModule, {
      logger: ['log', 'error', 'warn'],
    });
    logger.log('Nest application created.');

    const configService = app.get(ConfigService);
    const corsOrigin =
      configService.get<string>('URL') || 'http://localhost:80';
    if (!corsOrigin) {
      logger.error(
        'CORS origin is not defined. Check your .env file or configuration settings.',
      );
    } else {
      logger.log(`CORS origin resolved as: ${corsOrigin}`);
    }

    const corsOptions: CorsOptions = {
      origin: corsOrigin,
      methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
      credentials: true,
      allowedHeaders:
        'Origin, X-Requested-With, Content-Type, Accept, Authorization',
    };

    app.use(cookieParser());
    app.enableCors(corsOptions);
    logger.log(`CORS enabled with origin: ${corsOrigin}`);

    const seedService = app.get(SeedService);
    logger.log('Seed service initialized.');

    const hasUsers = await seedService.hasDataInTable('user');
    logger.log(`Checking if users table has data: ${hasUsers}`);

    if (!hasUsers) {
      logger.log('Seeding database...');
      await seedService.seed();
      logger.log('Database seeded.');
    } else {
      logger.log('Users data already exists. Skipping seeding.');
    }

    const port = configService.get<number>('PORT') || 3000;
    await app.listen(port);
    logger.log(`Application is running on http://localhost:${port}`);
  } catch (e) {
    logger.error('Error starting Nest application:', e.message, e.stack);
    throw e;
  }
}

start();
