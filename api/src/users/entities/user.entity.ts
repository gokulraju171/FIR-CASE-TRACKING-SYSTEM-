import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, Index } from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 100 })
  @Index()
  name: string;

  @Column({ length: 15, unique: true })
  @Index()
  phone: string;

  @Column({ name: 'aadhar_hash', length: 64, nullable: true })
  @Index()
  aadharHash: string;

  @Column({
    type: 'varchar',
    length: 20,
    default: 'CITIZEN'
  })
  role: string;

  @Column({ name: 'is_verified', default: false })
  isVerified: boolean;

  @Column({ name: 'is_active', default: true })
  isActive: boolean;

  @Column({ name: 'last_login', type: 'datetime', nullable: true })
  lastLogin: Date;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  // Police station code for police users
  @Column({ name: 'ps_code', length: 10, nullable: true })
  psCode: string;

  // Additional police user fields
  @Column({ name: 'badge_number', length: 20, nullable: true })
  badgeNumber: string;

  @Column({ name: 'designation', length: 50, nullable: true })
  designation: string;
}
