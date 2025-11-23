import { ConfigService } from '@nestjs/config';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { AuthenticatedUserDto } from '../../dto/auth/authenticated-user.dto';
import { Role } from '../../enums/role.enum';

export interface JwtRefreshPayload {
  id: string;
  name: string;
  role: Role;
  exp: number;
}

@Injectable()
export class JwtRefreshStrategy extends PassportStrategy(Strategy, 'jwt-refresh') {
  constructor(configService: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get<string>('SECRET_KEY_REFRESH_TOKEN')!,
    });
  }

  validate(payload: JwtRefreshPayload): AuthenticatedUserDto {
    // add logic to validate the payload
    return plainToInstance(AuthenticatedUserDto, {
      id: payload.id,
      name: payload.name,
      role: payload.role,
      exp: payload.exp,
    });
  }
}
