import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Role } from '../../enums/role.enum';
import { AuthenticatedUserDto } from '../../dto/auth/authenticated-user.dto';
import { plainToInstance } from 'class-transformer';

// Define data type for payload
export interface JwtPayload {
  id: string; // Usually is ID
  name: string;
  role: Role; // Assume you have roles in token
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(configService: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get<string>('SECRET_KEY_ACCESS_TOKEN')!,
    });
  }

  validate(payload: JwtPayload): AuthenticatedUserDto {
    // add logic to validate the payload
    return plainToInstance(AuthenticatedUserDto, {
      id: payload.id,
      name: payload.name,
      role: payload.role,
    });
  }
}
