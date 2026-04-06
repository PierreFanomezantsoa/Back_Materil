import { IsEnum, IsInt, IsNotEmpty, IsString, Min } from 'class-validator';
import { EtatMateriel } from '../entities/materiel.entity';

export class CreateMaterielDto {

  @IsString()
  @IsNotEmpty()
  n_materiel: string;

  @IsString()
  @IsNotEmpty()
  design: string;

  @IsEnum(EtatMateriel)
  etat: EtatMateriel;

  @IsInt()
  @Min(0)
  quantite: number;
}