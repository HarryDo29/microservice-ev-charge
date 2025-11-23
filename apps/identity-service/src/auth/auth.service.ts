import {
  BadRequestException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { AccountEntity } from '../account/entity/account.entity';
import { AccountService } from '../account/account.service';
import { RefreshTokenService } from '../refresh-token/refresh-token.service';
import { Argon2Service } from 'libs/common';
import { JwtService } from '@nestjs/jwt';
import { RedisService } from 'libs/common';
import { OAuth2Dto } from 'libs/common/src/dto/auth/oauth2.dto';
import { CreateOAuth2AccountDto } from 'libs/common/src/dto/account/createOAuth2Account.dto';
import { RegisterDto } from 'libs/common/src/dto/auth/registerAccount.dto';
import { LoginDto } from 'libs/common/src/dto/auth/loginAccount.dto';
import { UserResponseDto } from 'libs/common/src/dto/account/userResponse.dto';
import { CreateAccountDto } from 'libs/common/src/dto/account/createAccount.dto';
import { plainToInstance } from 'class-transformer'; // transfer from dto into object
import { StringValue } from 'ms';
import { roleToText } from 'libs/common/src/enums/role.enum';
import { MailService } from 'libs/common';
import { ChangePasswordDto } from 'libs/common/src/dto/auth/changePassword.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(AccountEntity) private readonly accRepo: Repository<AccountEntity>,
    private readonly accountService: AccountService,
    private readonly refreshTokenService: RefreshTokenService,
    private readonly argon2Service: Argon2Service,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly redisService: RedisService,
    private readonly mailService: MailService,
  ) {}

  // validate account before login by OAuth2
  async validateOAuth2Account(oauth2Dto: OAuth2Dto): Promise<{ profile: UserResponseDto }> {
    const { email, name, avatar_url, google_id } = oauth2Dto;
    // check if account already exists
    const account = await this.accountService.findAccountByEmail(email);
    if (account) {
      return {
        profile: account,
      };
    }
    // create account
    const nCreated = plainToInstance(CreateOAuth2AccountDto, {
      email: email,
      full_name: name,
      avatar_url: avatar_url,
      google_id: google_id,
    });
    const newAccount = await this.accountService.createOAuth2Account(nCreated);
    return { profile: newAccount };
  }

  // login by OAuth2
  async loginByOAuth2(account: UserResponseDto): Promise<{
    profile: UserResponseDto;
    access_token: string;
    refresh_token: string;
  }> {
    // generate access and refresh tokens
    const [accessToken, refreshToken] = await Promise.all([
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
          secret: this.configService.get<string>('SECRET_KEY_REFRESH_TOKEN')!,
          expiresIn: this.configService.get<string>('EXPIRED_IN_REFRESH_TOKEN')! as StringValue,
        },
      ),
    ]);
    console.log('accessToken', accessToken);
    console.log('refreshToken', refreshToken);

    //set access token to redis and refresh token to database
    await Promise.all([
      this.redisService.set(`id:${account.id}`, accessToken, 60 * 60),
      this.refreshTokenService.createRefreshToken(account.id, refreshToken),
    ]);
    return {
      profile: account,
      access_token: accessToken,
      refresh_token: refreshToken,
    };
  }

  // register by email
  async registerByEmail(registerDto: RegisterDto): Promise<{
    profile: UserResponseDto;
    access_token: string;
    refresh_token: string;
  }> {
    const { email, password, full_name } = registerDto;
    // check if account already exists
    const account = await this.accountService.findAccountByEmail(email);
    if (account) {
      throw new BadRequestException('Account already exists');
    }
    // create account
    const nCreated: CreateAccountDto = plainToInstance(CreateAccountDto, {
      full_name: full_name,
      email: email,
      password: password,
    });
    const newAccount = await this.accountService.createAccount(nCreated);
    // generate access and refresh tokens
    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync({
        id: newAccount.id,
        name: newAccount.full_name,
        role: roleToText(newAccount.role),
      }), // sign access token
      this.jwtService.signAsync(
        {
          id: newAccount.id,
          name: newAccount.full_name,
          role: roleToText(newAccount.role),
        },
        {
          secret: this.configService.get<string>('SECRET_KEY_REFRESH_TOKEN')!,
          expiresIn: this.configService.get<string>('EXPIRED_IN_REFRESH_TOKEN')! as StringValue,
        },
      ), // sign refresh token
    ]);

    // set access token to redis and refresh token to database
    await Promise.all([
      this.redisService.set(`id:${newAccount.id}`, accessToken, 60 * 60),
      this.refreshTokenService.createRefreshToken(newAccount.id, refreshToken),
    ]);
    return {
      profile: plainToInstance(UserResponseDto, {
        id: newAccount.id,
        full_name: newAccount.full_name,
        email: newAccount.email,
        phone_number: newAccount.phone_number,
        role: roleToText(newAccount.role),
        is_verified: newAccount.is_verified,
        is_active: newAccount.is_active,
        is_oauth2: newAccount.is_oauth2,
        avatar_url: newAccount.avatar_url || '',
      }),
      access_token: accessToken,
      refresh_token: refreshToken,
    };
  }

  // login by email
  async loginByEmail(loginDto: LoginDto): Promise<{
    profile: UserResponseDto;
    access_token: string;
    refresh_token: string;
  }> {
    const { email, password } = loginDto;
    // find account by email
    const account: AccountEntity | null = await this.accRepo.findOne({ where: { email } });
    if (!account) {
      throw new NotFoundException('Account not found');
    }

    // compare password
    const isPasswordValid = await this.argon2Service.verify(password, account.password_hash);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid password');
    }

    // generate access and refresh tokens
    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync({
        id: account.id,
        name: account.full_name,
        role: roleToText(account.role),
      }), // sign access token
      this.jwtService.signAsync(
        {
          id: account.id,
          name: account.full_name,
          role: roleToText(account.role),
        },
        {
          secret: this.configService.get<string>('SECRET_KEY_REFRESH_TOKEN')!,
          expiresIn: this.configService.get<string>('EXPIRED_IN_REFRESH_TOKEN')! as StringValue,
        },
      ), // sign refresh token
    ]);
    // set access token to redis and refresh token to database
    await Promise.all([
      this.redisService.set(`id:${account.id}`, accessToken, 60 * 60),
      this.refreshTokenService.createRefreshToken(account.id, refreshToken),
    ]);
    return {
      profile: plainToInstance(UserResponseDto, {
        id: account.id,
        full_name: account.full_name,
        email: account.email,
        phone_number: account.phone_number,
        is_verified: account.is_verified,
        is_active: account.is_active,
        is_oauth2: account.is_oauth2,
        role: account.role,
        avatar_url: account.avatar_url || '',
      }),
      access_token: accessToken,
      refresh_token: refreshToken,
    };
  }

  // validate access token
  async validateAccessToken(accessToken: string): Promise<UserResponseDto> {
    // verify access token
    const decoded = this.jwtService.verify(accessToken);
    if (!decoded) {
      throw new UnauthorizedException('Invalid access token');
    }
    // find account by id
    const account = await this.accountService.findAccountById(decoded['id'] as string);
    if (!account) {
      throw new NotFoundException('Account not found');
    }
    return account;
  }

  // send passcode
  async sendPasscode(account_id: string): Promise<void> {
    // find account by id
    const account: UserResponseDto | null = await this.accountService.findAccountById(account_id);
    if (!account) {
      throw new NotFoundException('Account not found');
    }

    // check if account is verified
    if (account.is_verified) {
      throw new BadRequestException('Account already verified');
    }

    // generate passcode
    const passcode = Math.floor(100000 + Math.random() * 900000);

    // create email verified token
    const emailVerifiedToken = await this.jwtService.signAsync(
      {
        id: account.id,
        passcode: passcode,
      },
      {
        secret: this.configService.get<string>('SECRET_KEY_EMAIL_VERIFIED')!,
        expiresIn: this.configService.get<string>('EXPIRED_IN_EMAIL_VERIFIED')! as StringValue,
      },
    );
    // set email verify token to redis and send passcode to user's email
    await Promise.all([
      this.redisService.set(`Email_verified:${account.id}`, emailVerifiedToken, 60 * 5),
      this.mailService.sendOtpVerification(account.email, passcode.toString()),
    ]);
    return;
  }

  // validate passcode
  async validateEmail(passcode: string, accountId: string): Promise<void> {
    // get email verified token from redis
    const emailVerifiedTokenFromRedis = await this.redisService.get(`Email_verified:${accountId}`);
    // console.log('emailVerifiedTokenFromRedis', emailVerifiedTokenFromRedis);
    if (!emailVerifiedTokenFromRedis) {
      throw new NotFoundException('Passcode not found');
    }

    // decode email verified token
    const emailVerifiedToken = await this.jwtService.verifyAsync(emailVerifiedTokenFromRedis, {
      secret: this.configService.get<string>('SECRET_KEY_EMAIL_VERIFIED')!,
    });
    // console.log('emailVerifiedToken', emailVerifiedToken);
    if (!emailVerifiedToken) {
      throw new UnauthorizedException('Invalid email verified token');
    }

    // check if passcode is valid
    if (emailVerifiedToken['passcode'] !== Number(passcode)) {
      // console.log('emailVerifiedToken[passcode]', emailVerifiedToken['passcode']);
      // console.log('passcode received', passcode);
      // console.log('Invalid passcode');
      throw new UnauthorizedException('Invalid passcode');
    }

    // update account is verified
    const updatedAccount = await this.accountService.updateAccount(accountId, {
      is_verified: true,
    });
    console.log('updatedAccount', updatedAccount);
    return;
  }

  // change password
  async changePassword(accountId: string, changePasswordDto: ChangePasswordDto): Promise<void> {
    // find account by id
    const account = await this.accRepo.findOne({ where: { id: accountId } });
    if (!account) {
      throw new NotFoundException('Account not found');
    }

    // compare old password
    const isOldPasswordValid = await this.argon2Service.verify(
      changePasswordDto.oldPassword,
      account.password_hash,
    );
    if (!isOldPasswordValid) {
      throw new UnauthorizedException('Invalid old password');
    }

    // update account password
    const hashedPassword = await this.argon2Service.hash(changePasswordDto.password);

    // update account password
    await this.accRepo.update(accountId, {
      password_hash: hashedPassword,
    });
    return;
  }

  // logout
  async logout(account_id: string): Promise<void> {
    // remove access token and refresh token from redis and database
    await Promise.all([
      this.redisService.del(`id:${account_id}`),
      this.refreshTokenService.createRefreshToken(account_id, ''),
    ]);
    return;
  }
}
