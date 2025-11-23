import { IsEmail, IsString, IsUUID, IsBoolean, IsUrl } from 'class-validator';
import { Expose } from 'class-transformer';

export class UserResponseDto {
  @Expose()
  @IsUUID()
  id: string;

  @Expose()
  @IsString()
  full_name: string;

  @Expose()
  @IsString()
  phone_number?: string;

  @Expose()
  @IsEmail()
  email: string;

  @Expose()
  @IsString()
  role: string;

  @Expose()
  @IsBoolean()
  is_verified: boolean;

  @Expose()
  @IsBoolean()
  is_active: boolean;

  @Expose()
  @IsBoolean()
  is_oauth2: boolean;

  @Expose()
  @IsUrl()
  avatar_url?: string;

  @Expose()
  @IsString()
  google_id?: string;
}
