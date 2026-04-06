import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { join } from 'path';
import express from 'express';
import helmet from 'helmet';
import compression from 'compression';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger('Bootstrap');

  const configService = app.get(ConfigService);

  const port = configService.get<number>('PORT') || 3000;
  const host = configService.get<string>('HOST') || '0.0.0.0';

  // =========================
  // 🔐 Sécurité HTTP
  // =========================
  app.use(helmet());
  app.use(compression());

  // =========================
  // 🌍 Gestion CORS dynamique
  // =========================
  const corsOrigins =
    configService.get<string>('CORS_ORIGIN')?.split(',') || [];

  app.enableCors({
    origin: (origin, callback) => {
      // Autoriser requêtes sans origin (ex: mobile app)
      if (!origin) return callback(null, true);

      if (corsOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error(`CORS bloqué pour : ${origin}`));
      }
    },
    credentials: true,
  });

  // =========================
  // 📌 Préfixe global API
  // =========================
  app.setGlobalPrefix('api');

  // =========================
  // ✅ Validation globale
  // =========================
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // =========================
  // 📁 Dossier uploads
  // =========================
  app.use(
    '/uploads',
    express.static(join(__dirname, '..', 'uploads')),
  );

  // =========================
  // 🚀 Démarrage serveur
  // =========================
  await app.listen(port, host);

  logger.log(`🚀 Server running on http://${host}:${port}/api`);
  logger.log(`🌍 Environment: ${process.env.NODE_ENV}`);
}

bootstrap();