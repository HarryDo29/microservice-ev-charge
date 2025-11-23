import { Global, Module, OnModuleInit, Injectable } from '@nestjs/common';
import { TypeOrmModule, TypeOrmModuleOptions, InjectDataSource } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { DataSource } from 'typeorm';

@Injectable()
class DatabaseConnectionLogger implements OnModuleInit {
  constructor(@InjectDataSource() private readonly dataSource: DataSource) {}

  onModuleInit() {
    if (this.dataSource.isInitialized) {
      const { host, port, database } = this.dataSource.options as any;
      console.log(`✅ PostgreSQL connected to ${database} at ${host}:${port}`);
    }
  }
}

@Global()
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService): TypeOrmModuleOptions => ({
        type: 'postgres',
        host: configService.get<string>('DB_HOST'),
        port: parseInt(configService.get<string>('DB_PORT')!, 10),
        username: configService.get<string>('DB_USERNAME'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_DATABASE'),
        autoLoadEntities: true, // Automatically load entities from TypeOrmModule.forFeature
        // synchronize: true, // WARNING: Don't use in production!
      }),
    }),
  ],
  controllers: [],
  providers: [DatabaseConnectionLogger],
  exports: [TypeOrmModule],
})
export class DatabaseModule {}
