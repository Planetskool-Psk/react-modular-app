# React MaaS (Micro-frontends as a Service) Architecture Report

## Project Overview

This project implements a **Module Federation-based micro-frontend architecture** using React, Vite, and TypeScript. It follows a monorepo structure managed by Turbo and npm workspaces, enabling independent development and deployment of business modules while maintaining a unified user experience.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                        Shell Application                     │
│                    (Main Host - Port 5173)                  │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                   Navigation & Routing                  │ │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐    │ │
│  │  │ LMS Module  │  │ ERP Module  │  │Future Module│    │ │
│  │  │(Port 5174)  │  │(Port 5175)  │  │             │    │ │
│  │  └─────────────┘  └─────────────┘  └─────────────┘    │ │
│  └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    Shared Packages Layer                     │
│  ┌─────────────────────┐  ┌─────────────────────────────────┐ │
│  │    @acme/shared     │  │         @acme/ui                │ │
│  │  • API Client      │  │  • Button Component             │ │
│  │  • Authentication  │  │  • Card Component               │ │
│  │  • Logger          │  │  • Theme Provider               │ │
│  │  • Types           │  │  • Shared Styles                │ │
│  └─────────────────────┘  └─────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

## Directory Structure

```
react-maas-npm-skeleton/
├── 📁 apps/                          # Application modules
│   ├── 📁 shell/                     # Main host application
│   │   ├── 📄 vite.config.ts         # Federation host config
│   │   └── 📁 src/
│   │       ├── 📄 routes.tsx         # Module routing setup
│   │       ├── 📄 remotes.d.ts       # TypeScript module declarations
│   │       └── 📁 components/
│   ├── 📁 module-lms/                # Learning Management System module
│   │   ├── 📄 vite.config.ts         # Federation remote config
│   │   └── 📁 src/
│   │       ├── 📄 Module.tsx         # Exported module component
│   │       └── 📁 pages/
│   └── 📁 module-erp/                # Enterprise Resource Planning module
│       ├── 📄 vite.config.ts         # Federation remote config
│       └── 📁 src/
│           ├── 📄 Module.tsx         # Exported module component
│           └── 📁 pages/
├── 📁 packages/                      # Shared libraries
│   ├── 📁 shared/                    # Business logic & utilities
│   │   └── 📁 src/
│   │       ├── 📄 apiClient.ts       # HTTP client
│   │       ├── 📄 auth.tsx           # Authentication utilities
│   │       ├── 📄 logger.ts          # Logging utilities
│   │       └── 📄 types.ts           # Shared TypeScript types
│   └── 📁 ui/                        # Shared UI components
│       └── 📁 src/
│           ├── 📁 components/        # Reusable components
│           └── 📁 styles/            # Theme & styling
├── 📁 deploy/                        # Deployment configurations
│   └── 📁 nginx/
│       └── 📄 nginx.conf             # Nginx proxy configuration
├── 📄 package.json                   # Root package.json with workspaces
├── 📄 turbo.json                     # Turbo build configuration
└── 📄 tsconfig.base.json             # Base TypeScript configuration
```

## Key Technologies & Dependencies

### Core Technologies
- **React 18.3.1** - UI framework
- **TypeScript 5.4.5** - Type safety
- **Vite** - Build tool and dev server
- **Module Federation** - Micro-frontend architecture
- **React Router DOM 6.26.1** - Client-side routing

### Development Tools
- **Turbo 2.0.5** - Monorepo build system
- **npm Workspaces** - Package management
- **ESLint & Prettier** - Code quality and formatting

### Architecture Components
- **@module-federation/vite** - Vite plugin for Module Federation
- **nginx** - Reverse proxy for production deployment

## Architecture Patterns

### 1. Module Federation Pattern
- **Host Application (Shell)**: Orchestrates and loads remote modules
- **Remote Applications (Modules)**: Independent deployable units
- **Shared Dependencies**: Common libraries shared across modules

### 2. Workspace Pattern
- **Monorepo Structure**: All code in single repository
- **Independent Packages**: Each module can be developed independently
- **Shared Packages**: Common utilities and components

### 3. Deployment Strategy
- **Independent Deployment**: Each module deployed separately
- **Subdomain Routing**: Different modules on different subdomains
- **Container-Ready**: Docker-friendly nginx configuration

## How to Create a New Module

> **📋 Detailed Guide Available**: For complete step-by-step instructions with code examples, see [`CREATE_NEW_MODULE.md`](./CREATE_NEW_MODULE.md)

### Quick Overview

Creating a new module involves these key steps:

1. **📁 Setup Structure**: Create directory and basic files
2. **📦 Configure Package**: Setup package.json with dependencies
3. **⚡ Configure Vite**: Setup Module Federation configuration
4. **🔧 Create Component**: Build the main Module component
5. **🔗 Integrate Shell**: Update shell app to load the new module
6. **🚀 Test & Deploy**: Verify functionality and deploy

### Essential Files to Create

```
apps/module-[NAME]/
├── package.json          # Dependencies and scripts
├── vite.config.ts        # Module Federation config
├── tsconfig.json         # TypeScript configuration
├── index.html           # HTML template
└── src/
    ├── main.tsx         # Standalone app entry
    ├── App.tsx          # Standalone app wrapper
    ├── Module.tsx       # Federation export (main component)
    └── pages/           # Module pages
```

### Key Configuration Points

1. **Module Federation Name**: Choose unique name (e.g., "analytics")
2. **Port Assignment**: Use next available port (5176, 5177, etc.)
3. **Shared Dependencies**: Include React, React Router, and shared packages
4. **Export Component**: Export main Module component via Federation
5. **Shell Integration**: Update shell's remotes, routes, and types

### Integration Checklist

- [ ] Add remote to shell's `vite.config.ts`
- [ ] Add route to shell's `routes.tsx`
- [ ] Add type declaration to `remotes.d.ts`
- [ ] Update navigation in shell
- [ ] Configure environment variables
- [ ] Update deployment configuration

**For detailed instructions with complete code examples, please refer to [`CREATE_NEW_MODULE.md`](./CREATE_NEW_MODULE.md)**

## Configuration Guide

### Development Environment Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Development Servers**:
   ```bash
   npm run dev
   ```

3. **Individual Module Development**:
   ```bash
   # Work on specific module
   cd apps/module-[MODULE_NAME]
   npm run dev
   ```

### Build Configuration

1. **Build All Applications**:
   ```bash
   npm run build
   ```

2. **Type Checking**:
   ```bash
   npm run typecheck
   ```

3. **Linting**:
   ```bash
   npm run lint
   ```

### Environment Variables

Create `.env` files for different environments:

```bash
# Development
VITE_LMS_REMOTE_DEV=http://localhost:5174/assets/remoteEntry.js
VITE_ERP_REMOTE_DEV=http://localhost:5175/assets/remoteEntry.js
VITE_[MODULE_NAME]_REMOTE_DEV=http://localhost:517[X]/assets/remoteEntry.js

# Production
VITE_LMS_REMOTE=https://lms.example.com/assets/remoteEntry.js
VITE_ERP_REMOTE=https://erp.example.com/assets/remoteEntry.js
VITE_[MODULE_NAME]_REMOTE=https://[MODULE_NAME].example.com/assets/remoteEntry.js
```

### Deployment Strategy

#### Development Deployment
- Each module runs on its own port
- Shell application proxies to modules during development
- Hot reloading works independently for each module

#### Production Deployment
- Each module deployed as separate container/service
- Nginx reverse proxy routes traffic based on subdomain
- Independent scaling and deployment possible

## Deployment Guide

### 1. Local Development Deployment

#### Prerequisites
```bash
# Ensure Node.js 18+ is installed
node --version

# Ensure npm is up to date
npm --version
```

#### Start All Modules
```bash
# Install all dependencies
npm install

# Start all applications in parallel
npm run dev
```

This will start:
- Shell (Host): http://localhost:5173
- LMS Module: http://localhost:5174
- ERP Module: http://localhost:5175

#### Start Individual Modules
```bash
# Start only shell
cd apps/shell && npm run dev

# Start only LMS module
cd apps/module-lms && npm run dev

# Start only ERP module
cd apps/module-erp && npm run dev
```

### 2. Production Build

#### Build All Applications
```bash
# Build all apps and packages
npm run build

# Preview production builds
npm run preview
```

#### Build Individual Applications
```bash
# Build specific module
cd apps/module-lms
npm run build
npm run preview
```

### 3. Docker Deployment

#### Create Dockerfiles for Each Application

**Shell Application Dockerfile** (`apps/shell/Dockerfile`):
```dockerfile
# Build stage
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY turbo.json ./
COPY tsconfig.base.json ./

# Copy packages
COPY packages/ ./packages/

# Copy shell app
COPY apps/shell/ ./apps/shell/

# Install dependencies
RUN npm ci

# Build the application
RUN npm run build -w apps/shell

# Production stage
FROM nginx:alpine

# Copy built assets
COPY --from=builder /app/apps/shell/dist /usr/share/nginx/html

# Copy nginx configuration
COPY apps/shell/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

**Module Dockerfile Template** (`apps/module-[NAME]/Dockerfile`):
```dockerfile
# Build stage
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY turbo.json ./
COPY tsconfig.base.json ./

# Copy packages
COPY packages/ ./packages/

# Copy module app
COPY apps/module-[NAME]/ ./apps/module-[NAME]/

# Install dependencies
RUN npm ci

# Build the application
RUN npm run build -w apps/module-[NAME]

# Production stage
FROM nginx:alpine

# Copy built assets
COPY --from=builder /app/apps/module-[NAME]/dist /usr/share/nginx/html

# Copy nginx configuration
COPY apps/module-[NAME]/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

#### Docker Compose Configuration

Create `docker-compose.yml`:
```yaml
version: '3.8'

services:
  # Reverse proxy
  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./deploy/nginx/nginx.conf:/etc/nginx/nginx.conf
    depends_on:
      - shell
      - module-lms
      - module-erp
    networks:
      - maas-network

  # Shell application (host)
  shell:
    build:
      context: .
      dockerfile: apps/shell/Dockerfile
    environment:
      - VITE_LMS_REMOTE=http://module-lms/assets/remoteEntry.js
      - VITE_ERP_REMOTE=http://module-erp/assets/remoteEntry.js
    networks:
      - maas-network

  # LMS module
  module-lms:
    build:
      context: .
      dockerfile: apps/module-lms/Dockerfile
    networks:
      - maas-network

  # ERP module
  module-erp:
    build:
      context: .
      dockerfile: apps/module-erp/Dockerfile
    networks:
      - maas-network

networks:
  maas-network:
    driver: bridge
```

#### Build and Run with Docker Compose
```bash
# Build all images
docker-compose build

# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down
```

### 4. Kubernetes Deployment

#### Create Kubernetes Manifests

**Namespace** (`k8s/namespace.yaml`):
```yaml
apiVersion: v1
kind: Namespace
metadata:
  name: maas-system
```

**Shell Deployment** (`k8s/shell-deployment.yaml`):
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: shell
  namespace: maas-system
spec:
  replicas: 2
  selector:
    matchLabels:
      app: shell
  template:
    metadata:
      labels:
        app: shell
    spec:
      containers:
      - name: shell
        image: your-registry/maas-shell:latest
        ports:
        - containerPort: 80
        env:
        - name: VITE_LMS_REMOTE
          value: "https://lms.your-domain.com/assets/remoteEntry.js"
        - name: VITE_ERP_REMOTE
          value: "https://erp.your-domain.com/assets/remoteEntry.js"
---
apiVersion: v1
kind: Service
metadata:
  name: shell-service
  namespace: maas-system
spec:
  selector:
    app: shell
  ports:
  - port: 80
    targetPort: 80
  type: ClusterIP
```

**Module Deployment Template** (`k8s/module-[NAME]-deployment.yaml`):
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: module-[NAME]
  namespace: maas-system
spec:
  replicas: 2
  selector:
    matchLabels:
      app: module-[NAME]
  template:
    metadata:
      labels:
        app: module-[NAME]
    spec:
      containers:
      - name: module-[NAME]
        image: your-registry/maas-module-[NAME]:latest
        ports:
        - containerPort: 80
---
apiVersion: v1
kind: Service
metadata:
  name: module-[NAME]-service
  namespace: maas-system
spec:
  selector:
    app: module-[NAME]
  ports:
  - port: 80
    targetPort: 80
  type: ClusterIP
```

**Ingress Configuration** (`k8s/ingress.yaml`):
```yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: maas-ingress
  namespace: maas-system
  annotations:
    nginx.ingress.kubernetes.io/rewrite-target: /
    nginx.ingress.kubernetes.io/ssl-redirect: "true"
spec:
  tls:
  - hosts:
    - app.your-domain.com
    - lms.your-domain.com
    - erp.your-domain.com
    secretName: maas-tls
  rules:
  - host: app.your-domain.com
    http:
      paths:
      - path: /
        pathType: Prefix
        backend:
          service:
            name: shell-service
            port:
              number: 80
  - host: lms.your-domain.com
    http:
      paths:
      - path: /
        pathType: Prefix
        backend:
          service:
            name: module-lms-service
            port:
              number: 80
  - host: erp.your-domain.com
    http:
      paths:
      - path: /
        pathType: Prefix
        backend:
          service:
            name: module-erp-service
            port:
              number: 80
```

#### Deploy to Kubernetes
```bash
# Apply all manifests
kubectl apply -f k8s/

# Check deployment status
kubectl get pods -n maas-system

# Check services
kubectl get services -n maas-system

# Check ingress
kubectl get ingress -n maas-system
```

### 5. Cloud Platform Deployments

#### AWS Deployment with ECS

**Task Definition** (`aws/task-definition.json`):
```json
{
  "family": "maas-shell",
  "networkMode": "awsvpc",
  "requiresCompatibilities": ["FARGATE"],
  "cpu": "256",
  "memory": "512",
  "executionRoleArn": "arn:aws:iam::account:role/ecsTaskExecutionRole",
  "containerDefinitions": [
    {
      "name": "shell",
      "image": "your-account.dkr.ecr.region.amazonaws.com/maas-shell:latest",
      "portMappings": [
        {
          "containerPort": 80,
          "protocol": "tcp"
        }
      ],
      "environment": [
        {
          "name": "VITE_LMS_REMOTE",
          "value": "https://lms.your-domain.com/assets/remoteEntry.js"
        }
      ],
      "logConfiguration": {
        "logDriver": "awslogs",
        "options": {
          "awslogs-group": "/ecs/maas-shell",
          "awslogs-region": "us-east-1",
          "awslogs-stream-prefix": "ecs"
        }
      }
    }
  ]
}
```

#### Vercel Deployment

Create `vercel.json` for each app:
```json
{
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/dist/$1"
    }
  ]
}
```

#### Netlify Deployment

Create `netlify.toml`:
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### 6. CI/CD Pipeline

#### GitHub Actions Workflow (`.github/workflows/deploy.yml`):
```yaml
name: Deploy MaaS Application

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
          cache: 'npm'
      
      - run: npm ci
      - run: npm run typecheck
      - run: npm run lint
      - run: npm run build

  deploy-shell:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Build and push Shell
        run: |
          docker build -f apps/shell/Dockerfile -t ${{ secrets.REGISTRY }}/maas-shell:${{ github.sha }} .
          docker push ${{ secrets.REGISTRY }}/maas-shell:${{ github.sha }}
      
      - name: Deploy to Kubernetes
        run: |
          kubectl set image deployment/shell shell=${{ secrets.REGISTRY }}/maas-shell:${{ github.sha }} -n maas-system

  deploy-modules:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    strategy:
      matrix:
        module: [lms, erp]
    steps:
      - uses: actions/checkout@v3
      - name: Build and push Module
        run: |
          docker build -f apps/module-${{ matrix.module }}/Dockerfile -t ${{ secrets.REGISTRY }}/maas-module-${{ matrix.module }}:${{ github.sha }} .
          docker push ${{ secrets.REGISTRY }}/maas-module-${{ matrix.module }}:${{ github.sha }}
      
      - name: Deploy to Kubernetes
        run: |
          kubectl set image deployment/module-${{ matrix.module }} module-${{ matrix.module }}=${{ secrets.REGISTRY }}/maas-module-${{ matrix.module }}:${{ github.sha }} -n maas-system
```

### 7. Environment Configuration

#### Production Environment Variables

Create `.env.production`:
```bash
# Shell Application
VITE_LMS_REMOTE=https://lms.your-domain.com/assets/remoteEntry.js
VITE_ERP_REMOTE=https://erp.your-domain.com/assets/remoteEntry.js

# API Endpoints
VITE_API_BASE_URL=https://api.your-domain.com
VITE_AUTH_URL=https://auth.your-domain.com

# Feature Flags
VITE_FEATURE_ANALYTICS=true
VITE_FEATURE_MONITORING=true
```

#### Staging Environment Variables

Create `.env.staging`:
```bash
# Shell Application
VITE_LMS_REMOTE=https://lms.staging.your-domain.com/assets/remoteEntry.js
VITE_ERP_REMOTE=https://erp.staging.your-domain.com/assets/remoteEntry.js

# API Endpoints
VITE_API_BASE_URL=https://api.staging.your-domain.com
VITE_AUTH_URL=https://auth.staging.your-domain.com

# Feature Flags
VITE_FEATURE_ANALYTICS=false
VITE_FEATURE_MONITORING=true
```

### 8. Monitoring and Health Checks

#### Health Check Endpoints

Add to each application's nginx configuration:
```nginx
location /health {
  access_log off;
  return 200 "healthy\n";
  add_header Content-Type text/plain;
}
```

#### Application Monitoring

**Dockerfile additions for monitoring**:
```dockerfile
# Add health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost/health || exit 1
```

### 9. Deployment Checklist

#### Pre-deployment
- [ ] Run `npm run typecheck` to ensure no TypeScript errors
- [ ] Run `npm run lint` to check code quality
- [ ] Run `npm run build` to verify builds succeed
- [ ] Test module federation in production build mode
- [ ] Verify environment variables are set correctly
- [ ] Check that all remote URLs are accessible

#### Post-deployment
- [ ] Verify all applications are running
- [ ] Test inter-module navigation
- [ ] Check browser console for federation errors
- [ ] Verify shared dependencies are loading correctly
- [ ] Test authentication flow across modules
- [ ] Monitor application performance metrics

#### Rollback Plan
- [ ] Keep previous Docker images tagged
- [ ] Have rollback scripts ready
- [ ] Monitor error rates after deployment
- [ ] Have incident response plan documented

### 10. Scaling Considerations

#### Horizontal Scaling
- Scale modules independently based on traffic
- Use load balancers for high availability
- Consider CDN for static assets

#### Performance Optimization
- Implement asset caching strategies
- Use compression for federation bundles
- Monitor bundle sizes and loading times
- Implement progressive loading for modules

### Best Practices

1. **Module Design**:
   - Keep modules focused on specific business domains
   - Minimize dependencies between modules
   - Use shared packages for common functionality

2. **Shared Dependencies**:
   - Mark React, React DOM, and React Router as singletons
   - Share UI components through @acme/ui package
   - Share business logic through @acme/shared package

3. **Type Safety**:
   - Maintain type declarations for remote modules
   - Use TypeScript project references for better build performance
   - Keep shared types in @acme/shared package

4. **Testing Strategy**:
   - Test modules in isolation
   - Test integration in shell application
   - Use component testing for shared UI components

5. **Performance**:
   - Use code splitting within modules
   - Lazy load module components
   - Optimize shared dependency bundling

## Troubleshooting Common Issues

### Module Not Loading
- Check if remote URL is accessible
- Verify Module Federation configuration
- Ensure shared dependencies versions match

### Type Errors
- Update `remotes.d.ts` with new module declarations
- Check TypeScript project references
- Verify shared package exports

### Build Failures
- Run type checking on individual modules
- Check for circular dependencies
- Verify all workspace dependencies are installed

### Development Server Issues
- Ensure unique ports for each module
- Check for port conflicts
- Verify Vite configuration is correct

## Future Enhancements

1. **Testing Infrastructure**:
   - Add Jest/Vitest for unit testing
   - Implement E2E testing with Playwright
   - Add visual regression testing

2. **CI/CD Pipeline**:
   - Automated testing on pull requests
   - Independent deployment pipelines
   - Automated dependency updates

3. **Monitoring & Observability**:
   - Error tracking integration
   - Performance monitoring
   - Module loading analytics

4. **Developer Experience**:
   - Module generator CLI tool
   - Hot reloading improvements
   - Better debugging tools

---

This architecture provides a scalable foundation for building enterprise-grade micro-frontend applications with independent development teams and deployment cycles while maintaining a cohesive user experience.
