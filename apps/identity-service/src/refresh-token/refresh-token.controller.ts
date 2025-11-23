import { Controller } from '@nestjs/common';
import { RefreshTokenService } from './refresh-token.service';
import { GrpcMethod, Payload } from '@nestjs/microservices';

@Controller()
export class RefreshTokenController {
  constructor(private readonly refreshTokenService: RefreshTokenService) {}

  @GrpcMethod('IdentityService', 'RefreshAccessToken')
  async refreshAccessToken(@Payload() payload: { account_id: string }): Promise<{
    access_token: string;
    refresh_token: string;
  }> {
    // console.log('đã vào đây');
    return this.refreshTokenService.refreshAccessToken(payload.account_id);
  }
}
