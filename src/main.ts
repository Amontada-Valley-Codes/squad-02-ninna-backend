import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

const door = process.env.PORT_API ?? 3002;
const logger = new Logger('Bootstrap');

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 🔹 Configuração do Swagger com base no SRS
  const config = new DocumentBuilder()
    .setTitle('Plataforma de Inovação Aberta Corporativa')
    .setDescription(`Plataforma multiempresa para gestão de desafios, ideias e startups. `)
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

await app.listen(door);
logger.log(`🚀 Aplicação rodando na porta http://localhost:${door}`);
logger.log(`📚 Swagger disponível em http://localhost:${door}/api/docs`);
}

bootstrap();
