import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

export enum EtatMateriel {
  MAUVAIS = 'mauvais',
  BON = 'bon',
  ABIME = 'abimé',
}

@Entity({ name: 'materiel' })
export class Materiel {

  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  n_materiel: string;

  @Column()
  design: string;

  @Column({
    type: 'enum',
    enum: EtatMateriel,
    default: EtatMateriel.BON,
  })
  etat: EtatMateriel;

  @Column({
    type: 'int',
    default: 0,
  })
  quantite: number;
}