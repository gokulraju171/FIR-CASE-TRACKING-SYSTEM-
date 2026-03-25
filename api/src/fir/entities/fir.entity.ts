import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, Index } from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { CaseStatus } from '../enums/case-status.enum';

@Entity('cases')
export class Fir {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'fir_no', length: 20, unique: true })
  @Index()
  firNo: string;

  @Column({ name: 'ps_code', length: 10 })
  @Index()
  psCode: string;

  @Column({ name: 'ps_name', length: 100 })
  psName: string;

  @Column({ 
    type: 'varchar',
    length: 20,
    default: 'REGISTERED'
  })
  status: string;

  @Column({ name: 'complainant_ref' })
  @Index()
  complainantRef: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'complainant_ref' })
  complainant: User;

  @Column({ name: 'accused_ref', nullable: true })
  @Index()
  accusedRef?: string;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'accused_ref' })
  accused?: User;

  @Column({ name: 'accused_name', length: 100, nullable: true })
  accusedName?: string;

  @Column({ name: 'accused_phone', length: 15, nullable: true })
  accusedPhone?: string;

  @Column({ name: 'accused_aadhar_hash', length: 64, nullable: true })
  accusedAadharHash?: string;

  @Column({ name: 'incident_date', type: 'datetime' })
  incidentDate: Date;

  @Column({ name: 'incident_location', length: 200 })
  incidentLocation: string;

  @Column({ name: 'incident_description', type: 'text' })
  incidentDescription: string;

  @Column({ name: 'category', length: 50 })
  category: string;

  @Column({ name: 'sub_category', length: 50, nullable: true })
  subCategory?: string;

  @Column({ name: 'io_assigned', length: 100, nullable: true })
  ioAssigned?: string;

  @Column({ name: 'io_badge_number', length: 20, nullable: true })
  ioBadgeNumber?: string;

  @Column({ name: 'priority', type: 'int', default: 3 })
  priority: number;

  @Column({ name: 'sla_days', type: 'int', default: 30 })
  slaDays: number;

  @Column({ name: 'sla_deadline', type: 'datetime', nullable: true })
  slaDeadline?: Date;

  @Column({ name: 'is_sensitive', default: false })
  isSensitive: boolean;

  @Column({ name: 'is_public', default: true })
  isPublic: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @Column({ name: 'closed_at', type: 'datetime', nullable: true })
  closedAt?: Date;

  @Column({ name: 'closed_reason', length: 200, nullable: true })
  closedReason?: string;
}
