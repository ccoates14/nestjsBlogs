import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { ClassSerializerInterceptor, ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import { AllExceptionsFilter } from './common/filters/http-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

   app.useGlobalPipes(new ValidationPipe({
    whitelist: true,       // strips unknown properties from DTOs
    forbidNonWhitelisted: true, // throws error if unknown props are sent
    transform: true,       // auto-transforms payloads to DTO class instances
  }));

  app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));

    // Swagger setup
  const config = new DocumentBuilder()
    .setTitle('Blog API')
    .setDescription('A NestJS blog REST API')
    .setVersion('1.0')
    .addBearerAuth()  // adds the Authorization header input to Swagger UI
    .build();

  // can add more swagger docs later

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);  // docs at /api

  const configService = app.get(ConfigService);
  const port = configService.get<number>('PORT') ?? 3000;

  app.useGlobalFilters(new AllExceptionsFilter());
  app.enableCors({
  origin: 'http://localhost:5173',
});

  await app.listen(port);
}
bootstrap();
