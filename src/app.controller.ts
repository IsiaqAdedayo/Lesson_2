import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller('app') // you can define roue here also
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get() // you can define roue here also
  getHello(): string {
    return this.appService.getHello();
  }
}
