# 🚀 Setup Guide - NestJS Project

Tài liệu hướng dẫn về các công cụ và cấu hình đã được setup trong dự án này.

## 📦 Các công cụ đã được cài đặt

### 1. ✨ Prettier - Code Formatter

**Chức năng:** Tự động format code theo chuẩn thống nhất.

**Cấu hình:** `.prettierrc`

```json
{
  "singleQuote": true, // Sử dụng single quote thay vì double quote
  "trailingComma": "all", // Thêm dấu phẩy ở cuối các object/array
  "printWidth": 100, // Độ dài tối đa mỗi dòng
  "tabWidth": 2, // Sử dụng 2 spaces cho indent
  "semi": true, // Luôn có dấu chấm phẩy
  "arrowParens": "always", // Luôn có ngoặc đơn cho arrow function
  "endOfLine": "lf", // Sử dụng Unix line ending
  "bracketSpacing": true, // Có space trong object brackets
  "useTabs": false // Sử dụng spaces thay vì tabs
}
```

**Cách sử dụng:**

```bash
# Format toàn bộ code
npm run format

# Kiểm tra format mà không sửa
npm run format:check
```

---

### 2. 🔍 ESLint - Code Linter

**Chức năng:** Phát hiện và sửa lỗi code, enforce coding standards.

**Cấu hình:** `eslint.config.mjs`

- Sử dụng TypeScript ESLint
- Tích hợp với Prettier
- Cấu hình phù hợp cho NestJS

**Cách sử dụng:**

```bash
# Lint và tự động fix
npm run lint

# Chỉ kiểm tra không fix
npm run lint:check
```

---

### 3. 🎯 EditorConfig

**Chức năng:** Đồng bộ cấu hình editor giữa các thành viên trong team.

**Cấu hình:** `.editorconfig`

- Charset: UTF-8
- End of line: LF (Unix style)
- Indent: 2 spaces
- Insert final newline: true
- Trim trailing whitespace: true

**Lưu ý:** Cần cài extension EditorConfig cho editor của bạn.

---

### 4. 🪝 Husky - Git Hooks

**Chức năng:** Tự động chạy scripts trước khi commit hoặc push.

**Hooks đã setup:**

- **pre-commit:** Chạy lint-staged trước khi commit
- **commit-msg:** Validate commit message format

**Cấu hình:** Thư mục `.husky/`

---

### 5. 🎨 lint-staged

**Chức năng:** Chỉ lint và format các files đã được staged (chuẩn bị commit).

**Cấu hình:** `.lintstagedrc.json`

```json
{
  "*.ts": [
    "eslint --fix", // Tự động fix lỗi ESLint
    "prettier --write" // Format code
  ],
  "*.{json,md}": [
    "prettier --write" // Format JSON và Markdown
  ]
}
```

**Hoạt động:** Tự động chạy khi bạn `git commit`.

---

### 6. 📝 CommitLint

**Chức năng:** Đảm bảo commit messages theo chuẩn Conventional Commits.

**Cấu hình:** `commitlint.config.js`

**Format commit message:**

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Các types được phép:**

- `feat`: Tính năng mới
- `fix`: Sửa bug
- `docs`: Thay đổi documentation
- `style`: Format code (không ảnh hưởng logic)
- `refactor`: Refactor code
- `perf`: Cải thiện performance
- `test`: Thêm hoặc sửa tests
- `build`: Thay đổi build system
- `ci`: Thay đổi CI configuration
- `chore`: Các thay đổi khác
- `revert`: Revert commit trước đó

**Ví dụ commit messages:**

```bash
git commit -m "feat: add user authentication module"
git commit -m "fix: resolve memory leak in charging service"
git commit -m "docs: update API documentation"
git commit -m "refactor(auth): improve token validation logic"
```

---

### 7. 🔗 Path Aliases (TypeScript)

**Chức năng:** Import modules dễ dàng hơn với đường dẫn ngắn gọn.

**Cấu hình trong `tsconfig.json`:**

```json
{
  "paths": {
    "@/*": ["src/*"],
    "@config/*": ["src/config/*"],
    "@modules/*": ["src/modules/*"],
    "@common/*": ["src/common/*"],
    "@utils/*": ["src/utils/*"]
  }
}
```

**Ví dụ sử dụng:**

```typescript
// Thay vì:
import { UserService } from '../../../modules/user/user.service';

// Sử dụng:
import { UserService } from '@modules/user/user.service';
```

---

### 8. 💻 VSCode Settings

**Chức năng:** Cấu hình VSCode để tự động format và lint khi save.

**Cấu hình:** `.vscode/settings.json`

- Format on save: enabled
- Auto fix ESLint on save: enabled
- Default formatter: Prettier

**Extensions được khuyến nghị:** `.vscode/extensions.json`

- Prettier - Code formatter
- ESLint
- EditorConfig for VS Code
- Jest Runner
- Jest

---

## 🎯 Workflow Đề Xuất

### Khi code:

1. Viết code bình thường
2. Save file → VSCode tự động format và fix ESLint
3. Commit changes:
   ```bash
   git add .
   git commit -m "feat: add new feature"
   ```
4. Husky sẽ tự động:
   - Chạy lint-staged (lint + format code đã staged)
   - Validate commit message format
5. Nếu tất cả pass → commit thành công ✅
6. Nếu có lỗi → fix và commit lại ❌

---

## 🛠️ Các Scripts Hữu Ích

```bash
# Development
npm run start:dev          # Chạy app ở chế độ watch
npm run start:debug        # Chạy app với debugger

# Build
npm run build              # Build production

# Formatting & Linting
npm run format             # Format toàn bộ code
npm run format:check       # Check format
npm run lint               # Lint và auto fix
npm run lint:check         # Chỉ check lint

# Testing
npm run test               # Chạy unit tests
npm run test:watch         # Chạy tests ở chế độ watch
npm run test:cov           # Chạy tests với coverage report
npm run test:e2e           # Chạy e2e tests
```

---

## 📁 Cấu trúc thư mục đề xuất

```
src/
├── common/              # Shared modules, guards, interceptors, decorators
│   ├── decorators/
│   ├── filters/
│   ├── guards/
│   ├── interceptors/
│   └── pipes/
├── config/              # Configuration files
│   ├── database.config.ts
│   └── app.config.ts
├── modules/             # Feature modules
│   ├── user/
│   │   ├── user.controller.ts
│   │   ├── user.service.ts
│   │   ├── user.module.ts
│   │   └── dto/
│   └── charging/
│       ├── charging.controller.ts
│       ├── charging.service.ts
│       └── charging.module.ts
├── utils/               # Utility functions
│   ├── helpers.ts
│   └── constants.ts
├── app.module.ts
└── main.ts
```

---

## 🔧 Troubleshooting

### Husky không hoạt động?

```bash
# Reinit Husky
npm run prepare
```

### Git hooks không chạy?

```bash
# Đảm bảo files trong .husky có quyền execute
chmod +x .husky/pre-commit
chmod +x .husky/commit-msg
```

### ESLint hoặc Prettier conflict?

- ESLint config đã tích hợp `eslint-config-prettier` để tránh conflict
- Nếu vẫn có vấn đề, ưu tiên Prettier cho formatting, ESLint cho code quality

---

## 📚 Tài Liệu Tham Khảo

- [NestJS Documentation](https://docs.nestjs.com/)
- [Prettier](https://prettier.io/)
- [ESLint](https://eslint.org/)
- [Husky](https://typicode.github.io/husky/)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [lint-staged](https://github.com/okonet/lint-staged)

---

## ✅ Checklist Setup

- [x] Prettier configured
- [x] ESLint configured
- [x] EditorConfig added
- [x] Husky installed and initialized
- [x] lint-staged configured
- [x] CommitLint configured
- [x] Path aliases configured
- [x] VSCode settings added
- [x] Git hooks working

**Happy Coding! 🎉**
