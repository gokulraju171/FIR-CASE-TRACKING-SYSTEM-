import { Controller, Get, Param } from '@nestjs/common';
import { PoliceStationService } from './police-station.service';

@Controller('police-stations')
export class PoliceStationController {
  constructor(private readonly policeStationService: PoliceStationService) {}

  @Get()
  findAll() {
    return this.policeStationService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.policeStationService.findOne(+id);
  }
}
