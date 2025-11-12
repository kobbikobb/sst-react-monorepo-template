# SST React Monorepo Template

A modern full-stack monorepo template using SST v3, React Router v7, and TypeScript.

## Features

- **Monorepo Structure**: Organized workspace with shared packages
- **Frontend**: React Router v7 with Vite and TailwindCSS v4
- **Backend**: AWS Lambda functions with Hono framework
- **Infrastructure**: SST v3 for AWS deployment (S3, Lambda, API Gateway)
- **Type Safety**: TypeScript throughout
- **Code Quality**: Biome for linting and formatting
- **Testing**: Vitest with React Testing Library

## Project Structure

```
├── infra/              # Infrastructure as Code (SST)
│   ├── api.ts         # Lambda function setup
│   ├── web.ts         # React app deployment
│   └── storage.ts     # S3 bucket
├── packages/
│   ├── core/          # Shared business logic
│   ├── functions/     # Lambda handlers
│   ├── scripts/       # CLI utilities
│   └── web/           # React frontend
└── sst.config.ts      # SST configuration
```

## Getting Started

### Fork This Template

1. **Fork on GitHub**: Click the "Fork" button at the top right of this repository
2. **Clone your fork**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/sst-react-monorepo-template.git
   cd sst-react-monorepo-template
   ```

### Rename the Project

Replace `sst-react-template` and `@template/*` with your project name throughout the codebase:

1. **Update root package.json** (`package.json`):
   ```json
   "name": "your-project-name"
   ```

2. **Update SST config** (`sst.config.ts`):
   ```typescript
   name: "your-project-name"
   ```

3. **Update package scopes** in all `packages/*/package.json` files:
   - `@template/core` → `@your-project/core`
   - `@template/functions` → `@your-project/functions`
   - `@template/scripts` → `@your-project/scripts`
   - `@template/web` → `@your-project/web`

4. **Update imports** in `packages/functions/src/api.ts`:
   ```typescript
   import { Example } from "@your-project/core/example";
   ```

5. **Update infrastructure resource names** (optional) in `infra/` and `sst.config.ts`:
   - `AppBucket` → `YourProjectBucket`
   - `AppApi` → `YourProjectApi`
   - `AppWeb` → `YourProjectWeb`

6. **Reinstall dependencies**:
   ```bash
   npm install
   ```

### Prerequisites

- Node.js 22+
- AWS Account (for deployment)
- AWS CLI configured

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

This starts the SST development environment with hot reload.

### Build

```bash
npm run build
```

### Deploy

```bash
npm run deploy
```

### Remove

```bash
npx sst remove
```

## Available Commands

- `npm run dev` - Start development environment
- `npm run build` - Build all packages
- `npm run test` - Run tests
- `npm run typecheck` - Type check all packages
- `npm run lint` - Lint code
- `npm run lint:fix` - Fix linting issues
- `npm run format` - Format code
- `npm run deploy` - Deploy to AWS

## Customization

1. Update package names in `package.json` files
2. Update infrastructure resource names in `infra/` files
3. Update app name in `sst.config.ts`
4. Add your routes in `packages/web/app/routes.ts`
5. Add your API endpoints in `packages/functions/src/api.ts`

## Tech Stack

- **Frontend**: React 19, React Router v7, TailwindCSS v4
- **Backend**: Hono, AWS Lambda
- **Infrastructure**: SST v3, AWS (S3, Lambda, API Gateway)
- **Build Tools**: Vite, Rolldown
- **Language**: TypeScript 5
- **Testing**: Vitest, Testing Library
- **Code Quality**: Biome
