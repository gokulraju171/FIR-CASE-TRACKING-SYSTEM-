import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class PoliceStation {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  code: string;

  @Column()
  district: string;

  @Column()
  state: string;
}
