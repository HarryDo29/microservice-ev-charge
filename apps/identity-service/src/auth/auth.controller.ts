import { Controller } from '@nestjs/common';
import { GrpcMethod, Payload } from '@nestjs/microservices';
import { AuthService } from './auth.service';
import { UserResponseDto } from 'libs/common/src/dto/account/userResponse.dto';
import { LoginDto } from 'libs/common/src/dto/auth/loginAccount.dto';
import { RegisterDto } from 'libs/common/src/dto/auth/registerAccount.dto';
import { ChangePasswordDto } from 'libs/common/src/dto/auth/changePassword.dto';
import { OAuth2Dto } from 'libs/common/src/dto/auth/oauth2.dto';

@Controller()
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @GrpcMethod('IdentityService', 'ValidateOAuth2Account')
  async validateOAuth2Account(@Payload() payload: OAuth2Dto): Promise<{
    profile: UserResponseDto;
  }> {
    return await this.authService.validateOAuth2Account(payload);
  }

  @GrpcMethod('IdentityService', 'LoginByOAuth2')
  async loginByOAuth2(@Payload() payload: UserResponseDto): Promise<{
    profile: UserResponseDto;
    access_token: string;
    refresh_token: string;
  }> {
    return await this.authService.loginByOAuth2(payload);
  }

  @GrpcMethod('IdentityService', 'LoginByEmail')
  async loginByEmail(@Payload() payload: LoginDto): Promise<{
    profile: UserResponseDto;
    access_token: string;
    refresh_token: string;
  }> {
    return await this.authService.loginByEmail(payload);
  }

  @GrpcMethod('IdentityService', 'RegisterByEmail')
  async registerByEmail(@Payload() payload: RegisterDto): Promise<{
    profile: UserResponseDto;
    access_token: string;
    refresh_token: string;
  }> {
    return await this.authService.registerByEmail(payload);
  }

  @GrpcMethod('IdentityService', 'SendPasscode')
  async sendPasscode(@Payload() payload: { account_id: string }): Promise<void> {
    await this.authService.sendPasscode(payload.account_id);
    return;
  }

  @GrpcMethod('IdentityService', 'ValidatePasscode')
  async validatePasscode(
    @Payload() payload: { passcode: string; account_id: string },
  ): Promise<void> {
    await this.authService.validateEmail(payload.passcode, payload.account_id);
    return;
  }

  @GrpcMethod('IdentityService', 'ChangePassword')
  async changePassword(
    @Payload() payload: { account_id: string; changePasswordDto: ChangePasswordDto },
  ): Promise<void> {
    await this.authService.changePassword(payload.account_id, payload.changePasswordDto);
    return;
  }

  @GrpcMethod('IdentityService', 'Logout')
  async logout(@Payload() payload: { account_id: string }): Promise<void> {
    await this.authService.logout(payload.account_id);
    return;
  }
}
