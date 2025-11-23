import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import type { ClientGrpc } from '@nestjs/microservices';
import { lastValueFrom, Observable } from 'rxjs';
import { UpdateAccountDto } from 'libs/common/src/dto/account/updateAccount.dto';
import { RegisterDto } from 'libs/common/src/dto/auth/registerAccount.dto';
import { LoginDto } from 'libs/common/src/dto/auth/loginAccount.dto';
import { ChangePasswordDto } from 'libs/common/src/dto/auth/changePassword.dto';
import { UserResponseDto } from 'libs/common/src/dto/account/userResponse.dto';
import { OAuth2Dto } from 'libs/common/src/dto/auth/oauth2.dto';

interface IdentityServiceGRPC {
  // account
  // update account
  UpdateAccount(payload: {
    account_id: string;
    updateAccountDto: UpdateAccountDto;
  }): Observable<UserResponseDto>;

  // find account by id
  FindAccountById(payload: { id: string }): Observable<UserResponseDto | null>;

  // find account by email
  FindAccountByEmail(payload: { email: string }): Observable<UserResponseDto | null>;

  // auth
  // validate OAuth2 account
  ValidateOAuth2Account(payload: OAuth2Dto): Observable<{
    profile: UserResponseDto;
  }>;

  // login by OAuth2
  LoginByOAuth2(payload: OAuth2Dto): Observable<{
    profile: UserResponseDto;
    access_token: string;
    refresh_token: string;
  }>;

  // login by email
  LoginByEmail(payload: LoginDto): Observable<{
    profile: UserResponseDto;
    access_token: string;
    refresh_token: string;
  }>;

  // register by email
  RegisterByEmail(payload: RegisterDto): Observable<{
    profile: UserResponseDto;
    access_token: string;
    refresh_token: string;
  }>;

  // send passcode
  SendPasscode(payload: { account_id: string }): Observable<void>;

  // validate passcode
  ValidatePasscode(payload: { passcode: string; account_id: string }): Observable<void>;

  // change password
  ChangePassword(payload: {
    account_id: string;
    changePasswordDto: ChangePasswordDto;
  }): Observable<void>;

  // logout
  Logout(payload: { account_id: string }): Observable<void>;

  // refresh token
  RefreshAccessToken(payload: { account_id: string }): Observable<{
    access_token: string;
    refresh_token: string;
  }>;
}

@Injectable()
export class IdentityService implements OnModuleInit {
  private identityService: IdentityServiceGRPC;

  constructor(@Inject('IDENTITY_PACKAGE') private identityClient: ClientGrpc) {}

  onModuleInit() {
    this.identityService = this.identityClient.getService<IdentityServiceGRPC>('IdentityService');
  }

  // update account
  async updateAccount(payload: {
    account_id: string;
    updateAccountDto: UpdateAccountDto;
  }): Promise<UserResponseDto> {
    return await lastValueFrom(this.identityService.UpdateAccount(payload));
  }

  // find account by id
  async findAccountById(payload: { id: string }): Promise<UserResponseDto | null> {
    return await lastValueFrom(this.identityService.FindAccountById(payload));
  }

  // find account by email
  async findAccountByEmail(payload: { email: string }): Promise<UserResponseDto | null> {
    return await lastValueFrom(this.identityService.FindAccountByEmail(payload));
  }

  // validate OAuth2 account
  async validateOAuth2Account(payload: OAuth2Dto): Promise<{
    profile: UserResponseDto;
  }> {
    return await lastValueFrom(this.identityService.ValidateOAuth2Account(payload));
  }

  // login by OAuth2
  async loginByOAuth2(payload: OAuth2Dto): Promise<{
    profile: UserResponseDto;
    access_token: string;
    refresh_token: string;
  }> {
    return await lastValueFrom(this.identityService.LoginByOAuth2(payload));
  }

  // login by email
  async loginByEmail(payload: LoginDto): Promise<{
    profile: UserResponseDto;
    access_token: string;
    refresh_token: string;
  }> {
    return await lastValueFrom(this.identityService.LoginByEmail(payload));
  }

  // register by email
  async registerByEmail(payload: RegisterDto): Promise<{
    profile: UserResponseDto;
    access_token: string;
    refresh_token: string;
  }> {
    return await lastValueFrom(this.identityService.RegisterByEmail(payload));
  }

  // send passcode
  async sendPasscode(payload: { account_id: string }): Promise<void> {
    return await lastValueFrom(this.identityService.SendPasscode(payload));
  }

  // validate passcode
  async validatePasscode(payload: { passcode: string; account_id: string }): Promise<void> {
    return await lastValueFrom(this.identityService.ValidatePasscode(payload));
  }

  // change password
  async changePassword(payload: {
    account_id: string;
    changePasswordDto: ChangePasswordDto;
  }): Promise<void> {
    return await lastValueFrom(this.identityService.ChangePassword(payload));
  }

  // logout
  async logout(payload: { account_id: string }): Promise<void> {
    return await lastValueFrom(this.identityService.Logout(payload));
  }

  // refresh access token
  async refreshAccessToken(payload: { account_id: string }): Promise<{
    access_token: string;
    refresh_token: string;
  }> {
    return await lastValueFrom(this.identityService.RefreshAccessToken(payload));
  }
}
