import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Materiel } from '../entities/materiel.entity';
import { CreateMaterielDto } from '../dto/create-materiel.dto';
import { UpdateMaterielDto } from '../dto/update-materiel.dto';

@Injectable()
export class MaterielService {

  constructor(
    @InjectRepository(Materiel)
    private readonly materielRepository: Repository<Materiel>,
  ) {}

  async create(createMaterielDto: CreateMaterielDto): Promise<Materiel> {
    const materiel = this.materielRepository.create(createMaterielDto);
    return await this.materielRepository.save(materiel);
  }

  async findAll(): Promise<Materiel[]> {
    return await this.materielRepository.find();
  }

  async findOne(id: number): Promise<Materiel> {
    const materiel = await this.materielRepository.findOne({
      where: { id },
    });

    if (!materiel) {
      throw new NotFoundException(`Materiel avec id ${id} introuvable`);
    }

    return materiel;
  }

  async update(id: number, updateMaterielDto: UpdateMaterielDto): Promise<Materiel> {
    const materiel = await this.findOne(id);

    Object.assign(materiel, updateMaterielDto);

    return await this.materielRepository.save(materiel);
  }

  async remove(id: number): Promise<void> {
    const materiel = await this.findOne(id);
    await this.materielRepository.remove(materiel);
  }
}