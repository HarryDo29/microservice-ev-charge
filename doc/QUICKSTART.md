# ⚡ Quick Start Guide

Hướng dẫn nhanh để bắt đầu với dự án NestJS này.

## 📋 Prerequisites

Đảm bảo bạn đã cài đặt:

- **Node.js** (v20 hoặc cao hơn) - [Download](https://nodejs.org/)
- **npm** hoặc **yarn**
- **Git**
- **VSCode** (khuyến nghị) với các extensions được đề xuất

## 🚀 Bắt đầu trong 5 phút

### 1️⃣ Clone và Install

```bash
# Di chuyển vào thư mục dự án (nếu chưa có)
cd microservice-ev-charge

# Cài đặt dependencies
npm install

# Setup git hooks (Husky)
npm run prepare
```

### 2️⃣ Cấu hình Environment Variables

Tạo file `.env` trong thư mục root:

```bash
# Tạo file .env
touch .env
```

Thêm nội dung cơ bản:

```env
NODE_ENV=development
PORT=3000
```

📖 Xem chi tiết tại [ENVIRONMENT.md](./ENVIRONMENT.md)

### 3️⃣ Chạy Development Server

```bash
# Start với watch mode
npm run start:dev
```

Server sẽ chạy tại `http://localhost:3000`

### 4️⃣ Test API

Mở browser hoặc Postman và truy cập:

```
GET http://localhost:3000
```

Bạn sẽ thấy response: `Hello World!`

---

## 🛠️ Commands thường dùng

### Development

```bash
npm run start:dev      # Chạy với watch mode (auto-reload)
npm run start:debug    # Chạy với debugger
```

### Code Quality

```bash
npm run lint           # Lint và auto-fix code
npm run format         # Format code với Prettier
npm run lint:check     # Check lint không fix
npm run format:check   # Check format không fix
```

### Testing

```bash
npm run test           # Chạy unit tests
npm run test:watch     # Chạy tests ở watch mode
npm run test:cov       # Chạy tests với coverage
npm run test:e2e       # Chạy end-to-end tests
```

### Build & Production

```bash
npm run build          # Build production
npm run start:prod     # Chạy production build
```

---

## 📝 Git Workflow với Hooks

Dự án đã setup **Husky + lint-staged + commitlint**. Khi bạn commit:

### Commit thành công ✅

```bash
git add .
git commit -m "feat: add user authentication"
```

**Tự động chạy:**

1. ✓ Lint code đã staged
2. ✓ Format code đã staged
3. ✓ Validate commit message format
4. ✓ Commit được tạo

### Commit bị reject ❌

```bash
git commit -m "Added new feature"  # Sai format!
```

**Lỗi:** Commit message không theo chuẩn Conventional Commits

**Fix:** Sử dụng đúng format

```bash
git commit -m "feat: add new feature"  # ✓ Đúng format
```

### Format Commit Message

```
<type>(<scope>): <subject>

[optional body]

[optional footer]
```

**Types:**

- `feat`: Tính năng mới
- `fix`: Sửa bug
- `docs`: Cập nhật docs
- `style`: Format code
- `refactor`: Refactor code
- `test`: Thêm tests
- `chore`: Các thay đổi khác

**Ví dụ:**

```bash
git commit -m "feat(auth): add JWT authentication"
git commit -m "fix(charging): resolve payment calculation error"
git commit -m "docs: update API documentation"
```

---

## 🏗️ Tạo Module mới

### Sử dụng NestJS CLI

```bash
# Tạo module mới
nest generate module users

# Tạo controller
nest generate controller users

# Tạo service
nest generate service users

# Hoặc tạo tất cả cùng lúc
nest generate resource users
```

### Với Path Aliases

```typescript
// Thay vì:
import { UserService } from '../../../modules/users/users.service';

// Sử dụng:
import { UserService } from '@modules/users/users.service';
```

---

## 🎯 VSCode Setup

### Recommended Extensions

Khi mở project lần đầu, VSCode sẽ gợi ý cài các extensions:

- ✨ Prettier - Code formatter
- 🔍 ESLint
- 📝 EditorConfig
- 🧪 Jest Runner

### Auto-format on Save

Settings đã được config sẵn trong `.vscode/settings.json`:

- Format on save: ✅ Enabled
- Auto fix ESLint: ✅ Enabled
- Default formatter: Prettier

---

## 🐛 Debugging trong VSCode

### Setup Launch Configuration

Tạo `.vscode/launch.json`:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Debug NestJS",
      "runtimeArgs": ["--nolazy", "-r", "ts-node/register"],
      "args": ["${workspaceFolder}/src/main.ts"],
      "env": {
        "NODE_ENV": "development"
      },
      "sourceMaps": true,
      "cwd": "${workspaceFolder}",
      "protocol": "inspector"
    }
  ]
}
```

### Hoặc attach vào process đang chạy

```bash
# Terminal 1: Start với debug mode
npm run start:debug

# VSCode: Attach debugger (F5)
```

---

## 📚 Next Steps

### Học thêm về setup

📖 [SETUP.md](./SETUP.md) - Chi tiết về tất cả công cụ đã setup

### Environment Variables

📖 [ENVIRONMENT.md](./ENVIRONMENT.md) - Hướng dẫn config biến môi trường

### NestJS Documentation

🌐 [NestJS Docs](https://docs.nestjs.com/) - Official documentation

### Project Structure

```
src/
├── common/          # Shared code (guards, filters, decorators)
├── config/          # Configuration files
├── modules/         # Feature modules
├── utils/           # Utility functions
├── app.module.ts    # Root module
└── main.ts          # Entry point
```

---

## ❓ Troubleshooting

### Port đã được sử dụng

```bash
# Thay đổi port trong .env
PORT=3001
```

### Git hooks không chạy

```bash
# Reinit Husky
npm run prepare

# Check permissions
chmod +x .husky/pre-commit
chmod +x .husky/commit-msg
```

### ESLint errors sau khi pull code mới

```bash
# Clear cache và reinstall
rm -rf node_modules package-lock.json
npm install
```

### TypeScript compilation errors

```bash
# Xóa build cache
rm -rf dist
npm run build
```

---

## 🎉 You're Ready!

Bạn đã sẵn sàng để bắt đầu code!

**Workflow đề xuất:**

1. 📝 Tạo feature branch: `git checkout -b feat/your-feature`
2. 💻 Code your feature
3. ✅ Commit với message chuẩn: `git commit -m "feat: your feature"`
4. 🚀 Push và tạo Pull Request

**Happy Coding! 🚀**
