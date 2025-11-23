import { Get, UseGuards, Req, Res, Controller } from '@nestjs/common';
import type { Request as RequestExpress, Response as ResponseExpress } from 'express';
import { IdentityService } from '../identity.service';
import { AuthGuard } from '@nestjs/passport';
import { OAuth2Dto } from 'libs/common/src/dto/auth/oauth2.dto';

@Controller('/google')
export class GoogleController {
  constructor(private readonly identityService: IdentityService) {}

  @Get('/redirect')
  @UseGuards(AuthGuard('google'))
  async googleAuthRedirect() {
    // Start the authentication process, Passport will handle it
  }

  @Get('/callback')
  @UseGuards(AuthGuard('google'))
  async googleAuthCallback(
    @Req() req: RequestExpress,
    @Res() response: ResponseExpress,
  ): Promise<void> {
    const user: OAuth2Dto = req.user as OAuth2Dto; // User is validated from strategy
    const { access_token, refresh_token } = await this.identityService.loginByOAuth2(user);
    response.cookie('accessToken', access_token, {
      httpOnly: true,
      expires: new Date(Date.now() + 15 * 60 * 1000), // 15 mins
    });
    console.log('save access token to cookie');
    response.cookie('refreshToken', refresh_token, {
      httpOnly: true,
      expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
    });
    console.log('save refresh token to cookie');
    // create session or JWT if needed
    // redirect after authentication
    response.redirect('http://localhost:5173/');
  }
}
