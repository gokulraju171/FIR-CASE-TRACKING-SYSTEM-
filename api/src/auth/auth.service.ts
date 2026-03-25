import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { OtpService } from './otp.service';
import { User } from '../users/entities/user.entity';
import { LoginDto } from './dto/login.dto';
import { VerifyOtpDto } from './dto/verify-otp.dto';
import { UserRole } from '../users/enums/user-role.enum';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    private otpService: OtpService,
  ) {}

  async requestOtp(phone: string): Promise<{ message: string }> {
    // Check if user exists or create new citizen user
    let user = await this.usersService.findByPhone(phone);
    
    if (!user) {
      // Auto-create citizen user if not exists
      user = await this.usersService.create({
        phone,
        name: 'Citizen', // Temporary name, can be updated later
        role: UserRole.CITIZEN,
        isVerified: false,
      });
    }

    // Generate and send OTP
    await this.otpService.generateAndSendOtp(phone);
    
    return { message: 'OTP sent successfully' };
  }

  async verifyOtp(verifyOtpDto: VerifyOtpDto): Promise<{ 
    accessToken: string; 
    refreshToken: string; 
    user: User;
  }> {
    const { phone, otp } = verifyOtpDto;
    
    // Verify OTP
    const isValid = await this.otpService.verifyOtp(phone, otp);
    if (!isValid) {
      throw new UnauthorizedException('Invalid OTP');
    }

    // Get user
    const user = await this.usersService.findByPhone(phone);
    if (!user) {
      throw new BadRequestException('User not found');
    }

    // Update user verification status and last login
    if (!user.isVerified) {
      user.isVerified = true;
      await this.usersService.update(user.id, { isVerified: true });
    }
    await this.usersService.updateLastLogin(user.id);

    // Generate tokens
    const tokens = await this.generateTokens(user);
    
    return {
      ...tokens,
      user,
    };
  }

  async login(loginDto: LoginDto): Promise<{ 
    accessToken: string; 
    refreshToken: string; 
    user: User;
  }> {
    const { phone, password } = loginDto;
    
    // For police/admin users with password login
    const user = await this.usersService.findByPhone(phone);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // TODO: Implement password verification for police/admin users
    // For now, we'll use OTP for all users
    throw new BadRequestException('Please use OTP login');
  }

  async refreshToken(refreshToken: string): Promise<{ accessToken: string }> {
    try {
      const payload = this.jwtService.verify(refreshToken, {
        secret: process.env.JWT_REFRESH_SECRET,
      });
      
      const user = await this.usersService.findOne(payload.sub);
      if (!user) {
        throw new UnauthorizedException('User not found');
      }

      return {
        accessToken: this.jwtService.sign(
          { 
            sub: user.id, 
            phone: user.phone, 
            role: user.role 
          },
          { expiresIn: process.env.JWT_EXPIRES_IN },
        ),
      };
    } catch (error) {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  private async generateTokens(user: User): Promise<{ 
    accessToken: string; 
    refreshToken: string; 
  }> {
    const payload = { 
      sub: user.id, 
      phone: user.phone, 
      role: user.role 
    };

    return {
      accessToken: this.jwtService.sign(payload),
      refreshToken: this.jwtService.sign(payload, {
        secret: process.env.JWT_REFRESH_SECRET,
        expiresIn: process.env.JWT_REFRESH_EXPIRES_IN,
      }),
    };
  }

  async validateUser(payload: any): Promise<User> {
    return await this.usersService.findOne(payload.sub);
  }

  async validateUserByPhoneAndPassword(phone: string, password: string): Promise<User | null> {
    // TODO: Implement password verification for police/admin users
    // For now, this method is a placeholder for future implementation
    const user = await this.usersService.findByPhone(phone);
    if (!user) {
      return null;
    }
    
    // In a real implementation, you would verify the password hash
    // For now, we'll use OTP authentication for all users
    return null;
  }
}
