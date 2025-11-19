import { Injectable } from '@nestjs/common';

@Injectable()
export class StationServiceService {
  getHello(): string {
    return 'Hello World!';
  }
}
