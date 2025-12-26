import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  await app.listen(3000, '0.0.0.0');
  const configService = app.get(ConfigService);
  const mongoUri = configService.get<string>('MONGO_URI');
  console.log(`Application is running on: ${await app.getUrl()}`);
  console.log(`MongoDB Connection String: ${mongoUri}`);
}
bootstrap();
