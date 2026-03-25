import { IsString, IsEmail, IsEnum, IsOptional, IsBoolean, Length, Matches } from 'class-validator';
import { UserRole } from '../enums/user-role.enum';

export class CreateUserDto {
  @IsString()
  @Length(2, 100)
  name: string;

  @IsString()
  @Length(10, 15)
  @Matches(/^[0-9+]+$/, { message: 'Phone number must contain only numbers and optional + sign' })
  phone: string;

  @IsOptional()
  @IsString()
  @Length(12, 64)
  aadharHash?: string;

  @IsEnum(UserRole)
  role: UserRole;

  @IsOptional()
  @IsString()
  @Length(3, 10)
  psCode?: string;

  @IsOptional()
  @IsString()
  @Length(3, 20)
  badgeNumber?: string;

  @IsOptional()
  @IsString()
  @Length(2, 50)
  designation?: string;

  @IsOptional()
  @IsBoolean()
  isVerified?: boolean;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
