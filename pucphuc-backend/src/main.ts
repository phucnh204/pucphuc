import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { join } from 'path';
import { NestExpressApplication } from '@nestjs/platform-express';
import cookieParser from 'cookie-parser';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.use(cookieParser());
  // CORS: cho phép frontend gọi API
  app.enableCors({
    origin: [
      'http://localhost:3000',
      'https://pucphuc.com',
      'http://localhost:3001',
      'https://www.pucphuc.com',
    ],
    credentials: true,
  });

  // Serve static files cho products
  app.useStaticAssets(join(__dirname, '..', 'uploads', 'products'), {
    prefix: '/uploads/products/',
  });
  app.useBodyParser('json', { limit: '150mb' }); // với JSON
  app.useBodyParser('urlencoded', { limit: '150mb', extended: true });
  await app.listen(8001);
}
bootstrap();
