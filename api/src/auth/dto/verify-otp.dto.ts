import { IsString, IsNotEmpty, Length, Matches } from 'class-validator';

export class VerifyOtpDto {
  @IsString()
  @IsNotEmpty()
  @Length(10, 15)
  @Matches(/^[0-9+]+$/, { message: 'Phone number must contain only numbers and optional + sign' })
  phone: string;

  @IsString()
  @IsNotEmpty()
  @Length(6, 6)
  @Matches(/^[0-9]+$/, { message: 'OTP must be a 6-digit number' })
  otp: string;
}
