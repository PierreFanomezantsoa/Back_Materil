// app.module.ts

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { join } from 'path';
import { ServeStaticModule } from '@nestjs/serve-static';
import { ConfigModule } from '@nestjs/config';

import { MaterielModule } from './menu-items/materiel.module';
import { AdminModule } from './menu-items/admin.module';

@Module({
   imports: [
     // configuration module must be first so other imports can rely on env variables
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env'],
    }),
    TypeOrmModule.forRoot({
        type: 'postgres',
        host: 'localhost',
        port: 5432,
        username: 'postgres',
        password: '0701',
        database: 'materiel',
        autoLoadEntities: true,
        synchronize: true,
     }),

     // MODIFICATION CRITIQUE ICI : Ciblez directement le dossier 'menus'
     ServeStaticModule.forRoot({
        // Le chemin physique pointe directement vers le dossier des images
        rootPath: join(__dirname, '..', 'uploads', 'menus'),
    
        // Le chemin HTTP doit correspondre exactement à ce que le contrôleur construit
        // Le contrôleur construit: http://.../uploads/menus/image.jpg
        serveRoot: '/uploads/menus',
     }),

   MaterielModule,
   AdminModule,
 ],
})
export class AppModule {}