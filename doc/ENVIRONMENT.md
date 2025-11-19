# 🔐 Environment Variables Configuration

Hướng dẫn cấu hình các biến môi trường cho dự án.

## Tạo file .env

Tạo file `.env` trong thư mục root của project với nội dung sau:

```env
# Application
NODE_ENV=development
PORT=3000
APP_NAME=microservice-ev-charge

# Database Configuration
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=postgres
DATABASE_NAME=ev_charging_db

# Redis Configuration (for caching)
REDIS_HOST=localhost
REDIS_PORT=6379

# JWT Configuration
JWT_SECRET=your-secret-key-here-change-in-production
JWT_EXPIRATION=1d
JWT_REFRESH_EXPIRATION=7d

# API Keys (if needed)
# EXTERNAL_API_KEY=your-api-key-here

# Logging
LOG_LEVEL=debug

# CORS
CORS_ORIGINS=http://localhost:3000,http://localhost:3001

# Rate Limiting
RATE_LIMIT_TTL=60
RATE_LIMIT_MAX=100
```

## 📝 Chi tiết các biến

### Application Settings

- `NODE_ENV`: Môi trường chạy (development, production, test)
- `PORT`: Port để chạy application (mặc định: 3000)
- `APP_NAME`: Tên của microservice

### Database

- `DATABASE_HOST`: Host của PostgreSQL database
- `DATABASE_PORT`: Port của database (mặc định: 5432)
- `DATABASE_USERNAME`: Username để connect database
- `DATABASE_PASSWORD`: Password để connect database
- `DATABASE_NAME`: Tên database

### Redis (Optional)

- `REDIS_HOST`: Host của Redis server
- `REDIS_PORT`: Port của Redis (mặc định: 6379)

### JWT Authentication

- `JWT_SECRET`: Secret key để sign JWT tokens (⚠️ **ĐỔI KEY NÀY TRONG PRODUCTION**)
- `JWT_EXPIRATION`: Thời gian hết hạn của access token
- `JWT_REFRESH_EXPIRATION`: Thời gian hết hạn của refresh token

### Logging

- `LOG_LEVEL`: Mức độ logging (debug, info, warn, error)

### Security

- `CORS_ORIGINS`: Danh sách origins được phép (ngăn cách bằng dấu phẩy)
- `RATE_LIMIT_TTL`: Time to live cho rate limiting (seconds)
- `RATE_LIMIT_MAX`: Số requests tối đa trong TTL window

## 🔒 Security Notes

1. **KHÔNG BAO GIỜ** commit file `.env` lên git
2. File `.env` đã được thêm vào `.gitignore`
3. Luôn sử dụng các secret keys mạnh trong production
4. Sử dụng các service như AWS Secrets Manager, HashiCorp Vault trong production

## 🌍 Các môi trường khác nhau

### Development

```env
NODE_ENV=development
LOG_LEVEL=debug
```

### Staging

```env
NODE_ENV=staging
LOG_LEVEL=info
```

### Production

```env
NODE_ENV=production
LOG_LEVEL=warn
```

## 📦 Sử dụng trong code

### Cài đặt @nestjs/config

```bash
npm install @nestjs/config
```

### Setup trong AppModule

```typescript
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
  ],
})
export class AppModule {}
```

### Sử dụng ConfigService

```typescript
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AppService {
  constructor(private configService: ConfigService) {}

  getDatabaseHost(): string {
    return this.configService.get<string>('DATABASE_HOST');
  }
}
```

## ✅ Validation

Bạn có thể thêm validation cho environment variables:

```typescript
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import * as Joi from 'joi';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: Joi.object({
        NODE_ENV: Joi.string()
          .valid('development', 'production', 'test', 'staging')
          .default('development'),
        PORT: Joi.number().default(3000),
        DATABASE_HOST: Joi.string().required(),
        DATABASE_PORT: Joi.number().default(5432),
      }),
    }),
  ],
})
export class AppModule {}
```
