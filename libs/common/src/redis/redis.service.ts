import { Injectable, Inject, OnModuleDestroy } from '@nestjs/common';
import { REDIS_CLIENT } from './redis.constants';
import { Redis as RedisClient } from 'ioredis';

@Injectable()
export class RedisService implements OnModuleDestroy {
  constructor(@Inject(REDIS_CLIENT) private readonly redisClient: RedisClient) {}

  // automatically close connection when app is shutting down to avoid process hanging
  async onModuleDestroy(): Promise<void> {
    await this.redisClient.quit();
    console.log('Redis connection closed gracefully');
  }

  // utility functions
  async get(key: string): Promise<string | null> {
    return this.redisClient.get(key);
  }

  async set(key: string, value: string, ttl?: number): Promise<string> {
    if (ttl) {
      return this.redisClient.set(key, value, 'EX', ttl);
    }
    return this.redisClient.set(key, value);
  }

  async del(key: string): Promise<number> {
    return this.redisClient.del(key);
  }

  // Getter to get the original instance if needed
  getClient(): RedisClient {
    return this.redisClient;
  }
}
