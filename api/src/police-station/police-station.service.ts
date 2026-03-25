import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PoliceStation } from './police-station.entity';

@Injectable()
export class PoliceStationService {
  constructor(
    @InjectRepository(PoliceStation)
    private readonly policeStationRepository: Repository<PoliceStation>,
  ) {}

  findAll(): Promise<PoliceStation[]> {
    return this.policeStationRepository.find();
  }

  findOne(id: number): Promise<PoliceStation> {
    return this.policeStationRepository.findOneBy({ id });
  }
}
