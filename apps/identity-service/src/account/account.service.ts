import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { AccountEntity } from './entity/account.entity';
import { Repository } from 'typeorm';
import { Argon2Service } from 'libs/common';
// import from libs/common
import { CreateAccountDto } from 'libs/common/src/dto/account/createAccount.dto';
import { UpdateAccountDto } from 'libs/common/src/dto/account/updateAccount.dto';
import { CreateOAuth2AccountDto } from 'libs/common/src/dto/account/createOAuth2Account.dto';
import { UserResponseDto } from 'libs/common/src/dto/account/userResponse.dto';
import { plainToInstance } from 'class-transformer';
import { roleToText } from 'libs/common/src/enums/role.enum';

@Injectable()
export class AccountService {
  constructor(
    @InjectRepository(AccountEntity) private readonly accRepo: Repository<AccountEntity>,
    private readonly argon2Service: Argon2Service,
  ) {}

  async createAccount(account: CreateAccountDto): Promise<AccountEntity> {
    // hash password
    const hashedPassword = await this.argon2Service.hash(account.password);
    // create account
    const newAccount = this.accRepo.create({
      ...account,
      password_hash: hashedPassword,
    });
    // save account
    return await this.accRepo.save(newAccount);
  }

  async createOAuth2Account(account: CreateOAuth2AccountDto): Promise<UserResponseDto> {
    // create account
    const newAccount = this.accRepo.create(account);
    newAccount.is_oauth2 = true;
    // save account
    const savedAccount = await this.accRepo.save(newAccount);
    return plainToInstance(UserResponseDto, {
      id: savedAccount.id,
      full_name: savedAccount.full_name,
      email: savedAccount.email,
      phone_number: savedAccount.phone_number,
      role: roleToText(savedAccount.role),
      is_verified: savedAccount.is_verified,
      is_active: savedAccount.is_active,
      is_oauth2: savedAccount.is_oauth2,
      avatar_url: savedAccount.avatar_url || '',
      google_id: savedAccount.google_id || '',
    });
  }

  async findAccountByEmail(email: string): Promise<UserResponseDto | null> {
    const acc = await this.accRepo.findOne({
      where: { email },
    });
    return acc
      ? plainToInstance(UserResponseDto, {
          id: acc.id,
          full_name: acc.full_name,
          email: acc.email,
          phone_number: acc.phone_number,
          role: roleToText(acc.role),
          is_verified: acc.is_verified,
          is_active: acc.is_active,
          is_oauth2: acc.is_oauth2,
          avatar_url: acc.avatar_url || '',
          google_id: acc.google_id || '',
        })
      : null;
  }

  async findAccountById(id: string): Promise<UserResponseDto | null> {
    const acc = await this.accRepo.findOne({
      where: { id },
    });
    return acc
      ? plainToInstance(UserResponseDto, {
          id: acc.id,
          full_name: acc.full_name,
          email: acc.email,
          phone_number: acc.phone_number,
          role: roleToText(acc.role),
          is_verified: acc.is_verified,
          is_active: acc.is_active,
          is_oauth2: acc.is_oauth2,
          avatar_url: acc.avatar_url || '',
          google_id: acc.google_id || '',
        })
      : null;
  }

  async updateAccount(
    account_id: string,
    updateAccountDto: UpdateAccountDto,
  ): Promise<UserResponseDto> {
    // find account
    const acc = await this.accRepo.findOne({
      where: { id: account_id },
    });
    if (!acc) {
      throw new NotFoundException('Account not found');
    }
    // update account
    const result = await this.accRepo.update(account_id, {
      ...updateAccountDto,
    });
    if (result.affected === 0) {
      throw new BadRequestException('Failed to update account');
    }
    // get updated account
    const updatedAcc = await this.accRepo.findOne({
      where: { id: account_id },
    });
    if (!updatedAcc) {
      throw new NotFoundException('Account not found');
    }
    return plainToInstance(UserResponseDto, {
      id: updatedAcc.id,
      full_name: updatedAcc.full_name,
      email: updatedAcc.email,
      phone_number: updatedAcc.phone_number,
      role: roleToText(updatedAcc.role),
      is_verified: updatedAcc.is_verified,
      is_active: updatedAcc.is_active,
      is_oauth2: updatedAcc.is_oauth2,
      avatar_url: updatedAcc.avatar_url || '',
      google_id: updatedAcc.google_id || '',
    });
  }
}
