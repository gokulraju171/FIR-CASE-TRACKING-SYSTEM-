import { IsString, IsNotEmpty, Length, Matches } from 'class-validator';

export class LoginDto {
  @IsString()
  @IsNotEmpty()
  @Length(10, 15)
  @Matches(/^[0-9+]+$/, { message: 'Phone number must contain only numbers and optional + sign' })
  phone: string;

  @IsString()
  @IsNotEmpty()
  @Length(6, 100)
  password: string;
}
