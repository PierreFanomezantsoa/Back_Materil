import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Materiel } from './entities/materiel.entity';
import { MaterielService } from './services/materiel.service';
import { MaterielController } from './controllers/materiel.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([Materiel]),
  ],
  controllers: [
    MaterielController,
  ],
  providers: [
    MaterielService,
  ],
  exports: [
    MaterielService, // utile si autre module doit utiliser MaterielService
  ],
})
export class MaterielModule {}