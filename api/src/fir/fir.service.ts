import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between, Like, In } from 'typeorm';
import { Fir } from './entities/fir.entity';
import { CreateFirDto } from './dto/create-fir.dto';
import { UpdateFirDto } from './dto/update-fir.dto';
import { CaseStatus } from './enums/case-status.enum';
import { UserRole } from '../users/enums/user-role.enum';

@Injectable()
export class FirService {
  constructor(
    @InjectRepository(Fir)
    private firRepository: Repository<Fir>,
  ) {}

  async create(createFirDto: CreateFirDto, userId: string): Promise<Fir> {
    // Generate FIR number (format: PSCODE/YEAR/SEQ)
    const currentYear = new Date().getFullYear();
    const psCode = createFirDto.psCode;
    
    // Get the last FIR number for this police station and year
    const lastFir = await this.firRepository.findOne({
      where: {
        psCode,
        firNo: Like(`${psCode}/${currentYear}/%`),
      },
      order: { createdAt: 'DESC' },
    });

    let sequence = 1;
    if (lastFir) {
      const lastSequence = parseInt(lastFir.firNo.split('/')[2]);
      sequence = lastSequence + 1;
    }

    const firNo = `${psCode}/${currentYear}/${sequence.toString().padStart(4, '0')}`;

    const fir = this.firRepository.create({
      ...createFirDto,
      firNo,
      complainantRef: userId,
      slaDeadline: new Date(Date.now() + createFirDto.slaDays * 24 * 60 * 60 * 1000),
    });

    return await this.firRepository.save(fir);
  }

  async findAll(userRole: UserRole, userId?: string, psCode?: string): Promise<Fir[]> {
    let query = this.firRepository.createQueryBuilder('fir');

    if (userRole === UserRole.CITIZEN) {
      query = query.where('fir.complainantRef = :userId', { userId });
    } else if (userRole === UserRole.POLICE) {
      if (psCode) {
        query = query.where('fir.psCode = :psCode', { psCode });
      }
    }
    // Admin can see all FIRs

    return await query
      .leftJoinAndSelect('fir.complainant', 'complainant')
      .leftJoinAndSelect('fir.accused', 'accused')
      .orderBy('fir.createdAt', 'DESC')
      .getMany();
  }

  async findOne(id: string, userRole: UserRole, userId?: string, psCode?: string): Promise<Fir> {
    const fir = await this.firRepository.findOne({
      where: { id },
      relations: ['complainant', 'accused'],
    });

    if (!fir) {
      throw new NotFoundException(`FIR with ID ${id} not found`);
    }

    // Check access permissions
    this.checkFirAccess(fir, userRole, userId, psCode);

    return fir;
  }

  async update(id: string, updateFirDto: UpdateFirDto, userRole: UserRole, userId?: string, psCode?: string): Promise<Fir> {
    const fir = await this.findOne(id, userRole, userId, psCode);
    
    Object.assign(fir, updateFirDto);
    
    // If status is changed to closed, set closed date
    if (updateFirDto.status === CaseStatus.CLOSED && fir.status !== CaseStatus.CLOSED) {
      fir.closedAt = new Date();
    }

    return await this.firRepository.save(fir);
  }

  async remove(id: string, userRole: UserRole, userId?: string, psCode?: string): Promise<void> {
    const fir = await this.findOne(id, userRole, userId, psCode);
    
    // Only admin can delete FIRs
    if (userRole !== UserRole.ADMIN) {
      throw new ForbiddenException('Only administrators can delete FIRs');
    }

    await this.firRepository.remove(fir);
  }

  async findByFirNo(firNo: string): Promise<Fir | null> {
    return await this.firRepository.findOne({
      where: { firNo },
      relations: ['complainant', 'accused'],
    });
  }

  async getStats(psCode?: string): Promise<any> {
    const query = this.firRepository.createQueryBuilder('fir');
    
    if (psCode) {
      query.where('fir.psCode = :psCode', { psCode });
    }

    const total = await query.getCount();
    
    const statusCounts = await query
      .select('fir.status', 'status')
      .addSelect('COUNT(fir.id)', 'count')
      .groupBy('fir.status')
      .getRawMany();

    const overdue = await query
      .where('fir.slaDeadline < :now', { now: new Date() })
      .andWhere('fir.status NOT IN (:...closedStatuses)', {
        closedStatuses: [CaseStatus.CLOSED, CaseStatus.DISPOSED, CaseStatus.WITHDRAWN],
      })
      .getCount();

    return {
      total,
      statusCounts,
      overdue,
    };
  }

  async searchFirs(
    query: string,
    userRole: UserRole,
    userId?: string,
    psCode?: string,
  ): Promise<Fir[]> {
    let searchQuery = this.firRepository
      .createQueryBuilder('fir')
      .where('(fir.firNo LIKE :query OR fir.incidentDescription LIKE :query)', {
        query: `%${query}%`,
      });

    if (userRole === UserRole.CITIZEN) {
      searchQuery = searchQuery.andWhere('fir.complainantRef = :userId', { userId });
    } else if (userRole === UserRole.POLICE) {
      if (psCode) {
        searchQuery = searchQuery.andWhere('fir.psCode = :psCode', { psCode });
      }
    }

    return await searchQuery
      .leftJoinAndSelect('fir.complainant', 'complainant')
      .leftJoinAndSelect('fir.accused', 'accused')
      .orderBy('fir.createdAt', 'DESC')
      .getMany();
  }

  private checkFirAccess(fir: Fir, userRole: UserRole, userId?: string, psCode?: string): void {
    if (userRole === UserRole.CITIZEN) {
      if (fir.complainantRef !== userId) {
        throw new ForbiddenException('Access denied to this FIR');
      }
    } else if (userRole === UserRole.POLICE) {
      if (psCode && fir.psCode !== psCode) {
        throw new ForbiddenException('Access denied to FIR from another police station');
      }
    }
    // Admin has access to all FIRs
  }
}
