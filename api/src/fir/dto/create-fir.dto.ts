import { IsString, IsNotEmpty, IsOptional, IsEnum, IsInt, IsPositive } from 'class-validator';
import { CaseStatus } from '../enums/case-status.enum';

export class CreateFirDto {
  @IsString()
  @IsNotEmpty()
  psCode: string;

  @IsString()
  @IsNotEmpty()
  psName: string;

  @IsString()
  @IsNotEmpty()
  incidentLocation: string;

  @IsString()
  @IsNotEmpty()
  incidentDescription: string;

  @IsString()
  @IsNotEmpty()
  category: string;

  @IsOptional()
  @IsString()
  subCategory?: string;

  @IsInt()
  @IsPositive()
  slaDays: number;

  @IsOptional()
  @IsEnum(CaseStatus)
  status?: CaseStatus;

  @IsOptional()
  ioAssigned?: string;

  @IsOptional()
  ioBadgeNumber?: string;

  @IsOptional()
  isSensitive?: boolean;

  @IsOptional()
  isPublic?: boolean;
}
