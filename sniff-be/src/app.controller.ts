import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { ConfigService } from '@nestjs/config';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private configService: ConfigService,
  ) {}

  @Get('env')
  getEnvVariable(): string {
    return this.configService.get<string>('JWT_SECRET');
  }
  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
