import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ConfigService } from '@nestjs/config';
import { IdentityService } from '../../identity.service';
import { OAuth2Dto } from 'libs/common/src/dto/auth/oauth2.dto';
import { Profile, Strategy } from 'passport-google-oauth20';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class OAuth2Strategy extends PassportStrategy(Strategy, 'google') {
  constructor(
    private readonly configService: ConfigService,
    private readonly identityService: IdentityService,
  ) {
    super({
      authorizationURL: configService.get<string>('GOOGLE_AUTHORIZATION_URL') as string,
      tokenURL: configService.get<string>('GOOGLE_TOKEN_URL') as string,
      clientID: configService.get<string>('GOOGLE_CLIENT_ID') as string,
      clientSecret: configService.get<string>('GOOGLE_CLIENT_SECRET') as string,
      callbackURL: configService.get<string>('GOOGLE_CALLBACK_URL') as string,
      scope: ['email', 'profile'],
    });
  }

  async validate(accessToken: string, refreshToken: string, profile: Profile) {
    console.log('profile', profile);
    const { id, name, emails, photos } = profile;
    // console.log('profile');
    // console.log(profile);
    // console.log('accessToken');
    // console.log(accessToken);

    if (!emails) {
      throw new UnauthorizedException('No email found');
    }

    // process profile from provider (Google)
    const payload: OAuth2Dto = plainToInstance(OAuth2Dto, {
      google_id: id,
      email: emails[0].value,
      name: name?.givenName || '',
      accessToken,
      avatar_url: photos?.[0]?.value || '',
    });

    // call service to save or check user
    return await this.identityService.validateOAuth2Account(payload);
  }
}
