import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe, Logger } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const port = process.env.PORT_API
  if (!port) throw new Error('variavel porta ausente')
  const logger = new Logger('Bootstrap');

  const app = await NestFactory.create(AppModule);

  app.enableCors(); // Habilita CORS para permitir requisições externas

  // 🔹 Pipes globais para validação e whitelist de DTOs
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // remove campos que não estão no DTO
      forbidNonWhitelisted: true,
      transform: true, // transforma body em DTO
    })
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
      'JWT-auth', // nome do security scheme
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
