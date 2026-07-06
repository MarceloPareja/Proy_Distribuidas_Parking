import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe());

  const config = new DocumentBuilder()
    .addServer('/api/usuarios')
    .addBearerAuth()
    .setTitle('Gestión de Usuarios')
    .setDescription('API para la gestión de usuarios, personas, roles y asignación de roles del sistema de Parking')
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/usuarios/docs', app, document);

  await app.listen(process.env.PORT ?? 3001);
}
bootstrap();
