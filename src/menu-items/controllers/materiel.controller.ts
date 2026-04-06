import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { MaterielService } from '../services/materiel.service';
import { CreateMaterielDto } from '../dto/create-materiel.dto';
import { UpdateMaterielDto } from '../dto/update-materiel.dto';

@Controller('materiel')
export class MaterielController {

  constructor(private readonly materielService: MaterielService) {}

  @Post()
  async create(@Body() createMaterielDto: CreateMaterielDto) {
    const materiel = await this.materielService.create(createMaterielDto);
    return {
      success: true,
      message: "Matériel ajouté avec succès",
      data: materiel
    };
  }

  @Get()
  async findAll() {
    const materiels = await this.materielService.findAll();
    return {
      success: true,
      data: materiels
    };
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const materiel = await this.materielService.findOne(id);
    return {
      success: true,
      data: materiel
    };
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateMaterielDto: UpdateMaterielDto,
  ) {
    const materiel = await this.materielService.update(id, updateMaterielDto);
    return {
      success: true,
      message: "Matériel modifié avec succès",
      data: materiel
    };
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.materielService.remove(id);
    return {
      success: true,
      message: "Matériel supprimé avec succès"
    };
  }
}