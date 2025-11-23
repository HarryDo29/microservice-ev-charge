import { Module, Global, DynamicModule, Provider } from '@nestjs/common';
import Redis from 'ioredis';
import { REDIS_CLIENT } from './redis.constants';
import { RedisService } from './redis.service';
import { RedisAsyncOptions, RedisModuleOptions } from './redis.interface';

@Global()
@Module({})
export class RedisModule {
  // allow app con to configure Redis when importing
  static registerAsync(options: RedisAsyncOptions): DynamicModule {
    const redisProvider: Provider = {
      provide: REDIS_CLIENT,
      useFactory: async (...args: RedisModuleOptions[]) => {
        const config: RedisModuleOptions = await options.useFactory(...args); // Spread args

        const client = new Redis({
          host: config.host,
          port: config.port,
        });

        client.on('connect', () => console.log('✅ Redis connected'));
        client.on('error', (err) => console.error('❌ Redis error', err));

        return client;
      },
      inject: options.inject || [],
    };

    return {
      module: RedisModule,
      imports: options.imports || [],
      providers: [redisProvider, RedisService],
      exports: [redisProvider, RedisService],
    };
  }
}
