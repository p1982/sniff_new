import { NestFactory } from '@nestjs/core';
import { DatabaseModule } from '../database/database.module';
import { DatabaseService } from '../database/database.service';

async function main() {
  const app = await NestFactory.createApplicationContext(DatabaseModule);
  const databaseService = app.get(DatabaseService);

  const databaseName = process.env.DATABASE_NAME || 'sniff-db';

  try {
    await databaseService.dropDatabase(databaseName);
  } catch (error) {
    console.error(`Error dropping database: ${error.message}`);
  } finally {
    await app.close();
  }
}

main();
