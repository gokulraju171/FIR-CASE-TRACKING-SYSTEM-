import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Fir } from './entities/fir.entity';
import { FirService } from './fir.service';
import { FirController } from './fir.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Fir])],
  controllers: [FirController],
  providers: [FirService],
  exports: [FirService],
})
export class FirModule {}
