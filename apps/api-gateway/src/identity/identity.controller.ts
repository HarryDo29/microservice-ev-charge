import { Body, Controller, Get, Post, Put, Query, UseGuards } from '@nestjs/common';
import { IdentityService } from './identity.service';
import { UpdateAccountDto } from 'libs/common/src/dto/account/updateAccount.dto';
import { UserResponseDto } from 'libs/common/src/dto/account/userResponse.dto';
import { JwtAuthGuard, JwtRefreshAuthGuard } from 'libs/common/src/jwt/guard/jwt-auth.guard';
import { AuthenticatedUser } from 'libs/common/src/decorator/user.decorator';
import { AuthenticatedUserDto } from 'libs/common/src/dto/auth/authenticated-user.dto';
import { LoginDto } from 'libs/common/src/dto/auth/loginAccount.dto';
import { RegisterDto } from 'libs/common/src/dto/auth/registerAccount.dto';
import { ChangePasswordDto } from 'libs/common/src/dto/auth/changePassword.dto';

@Controller('identity')
export class IdentityController {
  constructor(private readonly identityService: IdentityService) {}

  @Put('account')
  @UseGuards(JwtAuthGuard)
  async updateAccount(
    @AuthenticatedUser() user: AuthenticatedUserDto,
    @Body() updateAccountDto: UpdateAccountDto,
  ): Promise<UserResponseDto> {
    return await this.identityService.updateAccount({
      account_id: user.id,
      updateAccountDto,
    });
  }

  @Get('account')
  @UseGuards(JwtAuthGuard)
  async getMe(@AuthenticatedUser() user: AuthenticatedUserDto): Promise<UserResponseDto | null> {
    return await this.identityService.findAccountById({ id: user.id });
  }

  @Get('account/email')
  // gắn role guard cho endpoint này
  @UseGuards(JwtAuthGuard)
  async findAccountByEmail(@Query('email') email: string): Promise<UserResponseDto | null> {
    return await this.identityService.findAccountByEmail({ email });
  }

  @Post('auth/login')
  async login(@Body() loginDto: LoginDto): Promise<{
    profile: UserResponseDto;
    access_token: string;
    refresh_token: string;
  }> {
    return await this.identityService.loginByEmail(loginDto);
  }

  @Post('auth/register')
  async register(@Body() registerDto: RegisterDto): Promise<{
    profile: UserResponseDto;
    access_token: string;
    refresh_token: string;
  }> {
    return await this.identityService.registerByEmail(registerDto);
  }

  @Post('auth/send-passcode')
  @UseGuards(JwtAuthGuard)
  async sendPasscode(@AuthenticatedUser() user: AuthenticatedUserDto): Promise<void> {
    return await this.identityService.sendPasscode({ account_id: user.id });
  }

  @Post('auth/validate-passcode')
  @UseGuards(JwtAuthGuard)
  async validatePasscode(
    @AuthenticatedUser() user: AuthenticatedUserDto,
    @Body() payload: { passcode: string },
  ): Promise<void> {
    return await this.identityService.validatePasscode({
      passcode: payload.passcode,
      account_id: user.id,
    });
  }

  @Post('auth/change-password')
  @UseGuards(JwtAuthGuard)
  async changePassword(
    @AuthenticatedUser() user: AuthenticatedUserDto,
    @Body() payload: ChangePasswordDto,
  ): Promise<void> {
    return await this.identityService.changePassword({
      account_id: user.id,
      changePasswordDto: payload,
    });
  }

  @Post('auth/logout')
  @UseGuards(JwtAuthGuard)
  async logout(@AuthenticatedUser() user: AuthenticatedUserDto): Promise<void> {
    return await this.identityService.logout({ account_id: user.id });
  }

  @Post('auth/refresh-token')
  @UseGuards(JwtRefreshAuthGuard)
  async refreshToken(@AuthenticatedUser() user: AuthenticatedUserDto): Promise<{
    access_token: string;
    refresh_token: string;
  }> {
    return await this.identityService.refreshAccessToken({ account_id: user.id });
  }
}
