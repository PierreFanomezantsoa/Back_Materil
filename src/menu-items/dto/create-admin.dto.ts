import { IsString, IsEmail, MinLength } from 'class-validator';

export class CreateAdminDto {
  @IsString()
  nom: string;

  @IsString()
  telephone: string;

  @IsString()
  adresse: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;
}