import { ModuleMetadata } from '@nestjs/common';

// define data type for useFactory function
// it will return Redis configuration (host, port...) or Redis Client
export interface RedisModuleOptions {
  host: string;
  port: number;
  // password?: string;
}

// define structure for registerAsync
export interface RedisAsyncOptions extends Pick<ModuleMetadata, 'imports'> {
  // useFactory is required, it returns Promise<RedisModuleOptions> or RedisModuleOptions
  useFactory: (...args: any[]) => Promise<RedisModuleOptions> | RedisModuleOptions;

  // inject is array of dependencies for useFactory (e.g. [ConfigService])
  inject?: any[];
}
