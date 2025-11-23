import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { AuthenticatedUserDto } from '../dto/auth/authenticated-user.dto';

export const AuthenticatedUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): AuthenticatedUserDto => {
    const request = ctx.switchToHttp().getRequest();
    return plainToInstance(AuthenticatedUserDto, request.user);
  },
);
