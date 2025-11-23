import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { RefreshTokenEntity } from './entity/refreshToken.entity';
import { AccountService } from '../account/account.service';
import { RedisService } from 'libs/common';
import { JwtService } from '@nestjs/jwt';
import { StringValue } from 'ms';

@Injectable()
export class RefreshTokenService {
  constructor(
    @InjectRepository(RefreshTokenEntity)
    private readonly refreshTokenRepository: Repository<RefreshTokenEntity>,
    private readonly configService: ConfigService,
    private readonly redisService: RedisService,
    private readonly jwtService: JwtService,
    private readonly accountService: AccountService,
  ) {}

  async createRefreshToken(account_id: string, refresh_token: string): Promise<void> {
    // Check if refresh token already exists for this account
    const existingToken = await this.refreshTokenRepository.findOne({
      where: { account: { id: account_id } },
    });

    if (existingToken) {
      // Update existing token
      existingToken.token = refresh_token;
      await this.refreshTokenRepository.save(existingToken);
    } else {
      // Create new token
      const refreshToken = this.refreshTokenRepository.create({
        account: { id: account_id },
        token: refresh_token,
      });
      await this.refreshTokenRepository.save(refreshToken);
    }
  }

  async updateRefreshToken(account_id: string, refresh_token: string): Promise<void> {
    await this.refreshTokenRepository.update(
      { account: { id: account_id } },
      { token: refresh_token },
    );
  }

  async refreshAccessToken(account_id: string): Promise<{
    access_token: string;
    refresh_token: string;
  }> {
    const account = await this.accountService.findAccountById(account_id);
    if (!account) {
      throw new NotFoundException('User not found');
    }
    const [newAccessToken, newRefreshToken] = await Promise.all([
      this.jwtService.signAsync({
        id: account.id,
        name: account.full_name,
        role: account.role,
      }),
      this.jwtService.signAsync(
        {
          id: account.id,
          name: account.full_name,
          role: account.role,
        },
        {
          secret: this.configService.get<string>('SECRET_KEY_EMAIL_VERIFIED')!,
          expiresIn: this.configService.get<string>('EXPIRED_IN_EMAIL_VERIFIED')! as StringValue,
        },
      ),
    ]);
    // set access token to redis
    await Promise.all([
      this.redisService.set(`id:${account.id}`, newAccessToken, 15 * 60 * 60), // 15 minutes
      this.updateRefreshToken(account.id, newRefreshToken),
    ]);
    return {
      access_token: newAccessToken,
      refresh_token: newRefreshToken,
    };
  }
}
