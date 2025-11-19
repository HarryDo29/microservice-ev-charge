# 🎯 Best Practices - NestJS Development

Tài liệu tổng hợp các best practices khi phát triển với NestJS.

## 📁 Project Structure

### Recommended Structure

```
src/
├── common/                      # Shared code across modules
│   ├── constants/              # App constants
│   ├── decorators/             # Custom decorators
│   ├── dto/                    # Shared DTOs
│   ├── enums/                  # Enums
│   ├── exceptions/             # Custom exceptions
│   ├── filters/                # Exception filters
│   ├── guards/                 # Guards (auth, roles, etc.)
│   ├── interceptors/           # Interceptors (logging, transform, etc.)
│   ├── interfaces/             # Shared interfaces
│   ├── middleware/             # Middleware
│   ├── pipes/                  # Validation pipes
│   └── utils/                  # Utility functions
│
├── config/                      # Configuration
│   ├── database.config.ts
│   ├── jwt.config.ts
│   ├── app.config.ts
│   └── validation.schema.ts    # Joi validation schemas
│
├── modules/                     # Feature modules
│   ├── auth/
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   ├── auth.module.ts
│   │   ├── dto/
│   │   │   ├── login.dto.ts
│   │   │   └── register.dto.ts
│   │   ├── entities/
│   │   ├── guards/
│   │   └── strategies/
│   │
│   ├── users/
│   │   ├── users.controller.ts
│   │   ├── users.service.ts
│   │   ├── users.module.ts
│   │   ├── dto/
│   │   ├── entities/
│   │   └── interfaces/
│   │
│   └── charging/
│       └── ...
│
├── database/                    # Database related
│   ├── migrations/
│   ├── seeds/
│   └── database.module.ts
│
├── app.controller.ts
├── app.service.ts
├── app.module.ts
└── main.ts
```

---

## 🏗️ Module Design

### 1. Single Responsibility Principle

```typescript
// ✅ GOOD: Module chỉ handle authentication
@Module({
  imports: [JwtModule, PassportModule],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy],
  exports: [AuthService],
})
export class AuthModule {}

// ❌ BAD: Module làm quá nhiều việc
@Module({
  imports: [
    /* too many imports */
  ],
  controllers: [
    /* too many controllers */
  ],
  providers: [
    /* too many providers */
  ],
})
export class GodModule {}
```

### 2. Feature Modules

Mỗi feature nên có module riêng:

```typescript
// users.module.ts
@Module({
  imports: [TypeOrmModule.forFeature([User])],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService], // Export nếu module khác cần dùng
})
export class UsersModule {}
```

---

## 🎨 DTOs (Data Transfer Objects)

### 1. Validation với class-validator

```typescript
import { IsEmail, IsString, MinLength, IsOptional } from 'class-validator';

export class CreateUserDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8)
  password: string;

  @IsString()
  @IsOptional()
  name?: string;
}
```

### 2. Transformation DTOs

```typescript
import { Exclude, Expose, Transform } from 'class-transformer';

export class UserResponseDto {
  @Expose()
  id: string;

  @Expose()
  email: string;

  @Expose()
  name: string;

  @Exclude() // Không trả về password
  password: string;

  @Transform(({ value }) => new Date(value))
  createdAt: Date;
}
```

### 3. Reuse DTOs

```typescript
// update-user.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';

// Tất cả fields của CreateUserDto thành optional
export class UpdateUserDto extends PartialType(CreateUserDto) {}
```

---

## 🛡️ Error Handling

### 1. Custom Exceptions

```typescript
// exceptions/business.exception.ts
import { HttpException, HttpStatus } from '@nestjs/common';

export class BusinessException extends HttpException {
  constructor(message: string, statusCode = HttpStatus.BAD_REQUEST) {
    super(
      {
        statusCode,
        message,
        error: 'Business Logic Error',
      },
      statusCode,
    );
  }
}
```

### 2. Exception Filters

```typescript
// filters/http-exception.filter.ts
import { ExceptionFilter, Catch, ArgumentsHost, HttpException } from '@nestjs/common';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();
    const status = exception.getStatus();

    response.status(status).json({
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      message: exception.message,
    });
  }
}
```

### 3. Use trong Service

```typescript
import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class UsersService {
  async findOne(id: string) {
    const user = await this.userRepository.findOne({ where: { id } });

    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    return user;
  }
}
```

---

## 🔐 Security Best Practices

### 1. Validation Pipe (Global)

```typescript
// main.ts
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Strip props không có trong DTO
      forbidNonWhitelisted: true, // Throw error nếu có props không mong muốn
      transform: true, // Auto-transform payload thành DTO instance
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  await app.listen(3000);
}
```

### 2. CORS Configuration

```typescript
// main.ts
app.enableCors({
  origin: process.env.CORS_ORIGINS?.split(',') || ['http://localhost:3000'],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  credentials: true,
});
```

### 3. Helmet for Security Headers

```bash
npm install helmet
```

```typescript
// main.ts
import helmet from 'helmet';

app.use(helmet());
```

### 4. Rate Limiting

```bash
npm install @nestjs/throttler
```

```typescript
// app.module.ts
import { ThrottlerModule } from '@nestjs/throttler';

@Module({
  imports: [
    ThrottlerModule.forRoot([
      {
        ttl: 60000, // 60 seconds
        limit: 10, // 10 requests
      },
    ]),
  ],
})
export class AppModule {}
```

---

## 🎯 Guards & Interceptors

### 1. Auth Guard

```typescript
// guards/jwt-auth.guard.ts
import { Injectable, ExecutionContext } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  canActivate(context: ExecutionContext) {
    return super.canActivate(context);
  }
}
```

### 2. Roles Guard

```typescript
// guards/roles.guard.ts
import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const roles = this.reflector.get<string[]>('roles', context.getHandler());
    if (!roles) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user;

    return roles.some((role) => user.roles?.includes(role));
  }
}
```

### 3. Logging Interceptor

```typescript
// interceptors/logging.interceptor.ts
import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const now = Date.now();
    const request = context.switchToHttp().getRequest();

    return next.handle().pipe(
      tap(() => {
        console.log(`${request.method} ${request.url} - ${Date.now() - now}ms`);
      }),
    );
  }
}
```

---

## 🔧 Configuration Management

### 1. Use ConfigModule

```typescript
// app.module.ts
import { ConfigModule } from '@nestjs/config';
import * as Joi from 'joi';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: Joi.object({
        NODE_ENV: Joi.string().valid('development', 'production', 'test').default('development'),
        PORT: Joi.number().default(3000),
        DATABASE_URL: Joi.string().required(),
      }),
    }),
  ],
})
export class AppModule {}
```

### 2. Configuration Namespaces

```typescript
// config/database.config.ts
import { registerAs } from '@nestjs/config';

export default registerAs('database', () => ({
  host: process.env.DATABASE_HOST,
  port: parseInt(process.env.DATABASE_PORT, 10) || 5432,
  username: process.env.DATABASE_USERNAME,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
}));
```

---

## 🧪 Testing Best Practices

### 1. Unit Test Example

```typescript
// users.service.spec.ts
import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from './entities/user.entity';

describe('UsersService', () => {
  let service: UsersService;
  let mockRepository: any;

  beforeEach(async () => {
    mockRepository = {
      findOne: jest.fn(),
      save: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: getRepositoryToken(User),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findOne', () => {
    it('should return a user', async () => {
      const user = { id: '1', email: 'test@test.com' };
      mockRepository.findOne.mockResolvedValue(user);

      const result = await service.findOne('1');

      expect(result).toEqual(user);
      expect(mockRepository.findOne).toHaveBeenCalledWith({ where: { id: '1' } });
    });
  });
});
```

### 2. E2E Test Example

```typescript
// users.e2e-spec.ts
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from './../src/app.module';

describe('UsersController (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('/users (GET)', async () => {
    await request(app.getHttpServer())
      .get('/users')
      .expect(200)
      .expect((res) => {
        expect(Array.isArray(res.body)).toBe(true);
      });
  });
});
```

---

## 📝 Documentation

### 1. Swagger/OpenAPI

```bash
npm install @nestjs/swagger
```

```typescript
// main.ts
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('EV Charging API')
    .setDescription('API documentation for EV Charging System')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(3000);
}
```

### 2. Swagger Decorators

```typescript
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('users')
@Controller('users')
export class UsersController {
  @Get()
  @ApiOperation({ summary: 'Get all users' })
  @ApiResponse({ status: 200, description: 'Return all users' })
  findAll() {
    return this.usersService.findAll();
  }
}
```

---

## 🚀 Performance Tips

### 1. Database Indexing

```typescript
@Entity()
@Index(['email']) // Add index
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;
}
```

### 2. Caching

```bash
npm install @nestjs/cache-manager cache-manager
```

```typescript
import { CacheModule } from '@nestjs/cache-manager';

@Module({
  imports: [
    CacheModule.register({
      ttl: 60, // seconds
      max: 100, // maximum number of items in cache
    }),
  ],
})
export class AppModule {}
```

### 3. Lazy Loading Modules

```typescript
// Dynamic imports cho routes ít dùng
{
  path: 'admin',
  loadChildren: () => import('./admin/admin.module').then(m => m.AdminModule),
}
```

---

## ✅ Code Quality Checklist

- [ ] Tất cả DTOs có validation
- [ ] Services có error handling đầy đủ
- [ ] Controllers không chứa business logic
- [ ] Có unit tests cho services
- [ ] Có e2e tests cho critical flows
- [ ] API có documentation (Swagger)
- [ ] Environment variables được validate
- [ ] Sensitive data không bị log
- [ ] Database queries có pagination
- [ ] API có rate limiting
- [ ] CORS được configure đúng
- [ ] Authentication & authorization implemented
- [ ] Error responses có format nhất quán

---

**Happy Coding! 🎉**
