import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as crypto from 'crypto';

interface OtpData {
  otp: string;
  expiry: number;
}

@Injectable()
export class OtpService {
  private readonly otpExpiry: number;
  private otpStore: Map<string, OtpData> = new Map();

  constructor(private configService: ConfigService) {
    this.otpExpiry = this.configService.get('OTP_EXPIRY_MINUTES', 10) * 60 * 1000; // Convert to milliseconds
  }

  async generateAndSendOtp(phone: string): Promise<void> {
    // Generate 6-digit OTP
    const otp = crypto.randomInt(100000, 999999).toString();
    const expiry = Date.now() + this.otpExpiry;

    // Store OTP in memory with expiry
    this.otpStore.set(phone, { otp, expiry });

    // TODO: Integrate with actual SMS/email service
    // For development, we'll just log the OTP
    console.log(`OTP for ${phone}: ${otp}`);

    // In production, you would integrate with:
    // - Twilio for SMS
    // - Nodemailer for email
    // - Other SMS providers
  }

  async verifyOtp(phone: string, otp: string): Promise<boolean> {
    const otpData = this.otpStore.get(phone);

    if (!otpData || Date.now() > otpData.expiry) {
      return false; // OTP expired or never generated
    }

    // Compare OTPs
    const isValid = otpData.otp === otp;

    // Remove OTP after verification (one-time use)
    if (isValid) {
      this.otpStore.delete(phone);
    }

    return isValid;
  }

  async resendOtp(phone: string): Promise<void> {
    // First check if there's an existing OTP
    const existingOtp = this.otpStore.get(phone);

    if (existingOtp && Date.now() < existingOtp.expiry) {
      // If OTP exists and hasn't expired, extend its expiry
      existingOtp.expiry = Date.now() + this.otpExpiry;
    } else {
      // Generate new OTP
      await this.generateAndSendOtp(phone);
    }
  }

  async getOtpRemainingTime(phone: string): Promise<number> {
    const otpData = this.otpStore.get(phone);

    if (!otpData) {
      return 0;
    }

    const remaining = Math.max(0, Math.floor((otpData.expiry - Date.now()) / 1000));
    return remaining;
  }
}
