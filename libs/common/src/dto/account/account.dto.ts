import { Expose } from 'class-transformer';
import { Role } from '../../enums/role.enum';
import { IsEmail, IsString, IsEnum, IsBoolean, IsUrl } from 'class-validator';

export class AccountDto {
  @Expose()
  @IsString()
  id: string;

  @Expose()
  @IsString()
  full_name: string;

  @Expose()
  @IsEmail()
  email: string;

  @Expose()
  @IsString()
  phone_number?: string;

  @Expose()
  @IsEnum(Role)
  role: Role;

  @Expose()
  @IsBoolean()
  is_verified: boolean;

  @Expose()
  @IsBoolean()
  is_active: boolean;

  @Expose()
  @IsBoolean()
  is_oauth2?: boolean;

  @Expose()
  @IsUrl()
  avatar_url?: string;

  @Expose()
  @IsString()
  google_id?: string;
}
