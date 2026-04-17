import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }), // whitelist: true will remove any property that is not in the DTO and forbidNonWhitelisted: true will throw an error if any property that is not in the DTO is found and transform: true will transform the DTO to the correct type. always: true is used to validate the DTO even if it is not in the request body
  );
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
