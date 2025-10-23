import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe, Logger } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const logger = new Logger('Bootstrap');

  const app = await NestFactory.create(AppModule);

  // 🔹 Configuração de porta usando ConfigService ou fallback
  const configService = app.get(ConfigService);
  const port = configService.get<number>('PORT_API') || 3001;

  app.enableCors(); // Habilita CORS para permitir requisições externas

  // 🔹 Pipes globais para validação e whitelist de DTOs
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // remove campos que não estão no DTO
      forbidNonWhitelisted: true,
      transform: true, // transforma body em DTO
    }),
  );

  // 🔹 Configuração do Swagger
  const config = new DocumentBuilder()
    .setTitle('Plataforma de Inovação Aberta Corporativa')
    .setDescription(
      'Plataforma multiempresa para gestão de desafios, ideias, startups e usuários.',
    )
    .setVersion('1.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'Authorization',
        in: 'header',
      },
      'JWT-auth',
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  // 🔹 Start da aplicação
  await app.listen(port);
  logger.log(`🚀 Aplicação rodando na porta http://localhost:${port}`);
  logger.log(`📚 Swagger disponível em http://localhost:${port}/api/docs`);
}

bootstrap();
