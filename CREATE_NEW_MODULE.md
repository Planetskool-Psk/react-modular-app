# How to Create a New Module - Step by Step Guide

This guide provides detailed instructions for adding a new module to the React MaaS (Micro-frontends as a Service) architecture.

## Prerequisites

- Node.js 18+ installed
- npm 8+ installed
- Basic understanding of React and TypeScript
- Familiarity with Module Federation concepts

## Overview

Creating a new module involves:
1. Setting up the module structure
2. Configuring package.json
3. Setting up Vite with Module Federation
4. Creating the module component
5. Configuring TypeScript
6. Setting up the standalone application
7. Integrating with the shell application
8. Testing and deployment

---

## Step 1: Create Module Directory Structure

```bash
# Navigate to the apps directory
cd apps

# Create new module directory (replace 'analytics' with your module name)
mkdir module-analytics
cd module-analytics

# Create the basic structure
mkdir src
mkdir src/pages
mkdir src/components

# Create required files
touch package.json
touch tsconfig.json
touch vite.config.ts
touch index.html
touch src/main.tsx
touch src/App.tsx
touch src/Module.tsx
touch src/pages/AnalyticsHome.tsx
```

**Expected structure:**
```
apps/module-analytics/
├── package.json
├── tsconfig.json
├── vite.config.ts
├── index.html
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── Module.tsx
    ├── components/
    └── pages/
        └── AnalyticsHome.tsx
```

---

## Step 2: Configure package.json

Create `apps/module-analytics/package.json`:

```json
{
  "name": "@acme/module-analytics",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "lint": "eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "@acme/shared": "workspace:*",
    "@acme/ui": "workspace:*",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.26.1"
  },
  "devDependencies": {
    "@module-federation/vite": "^1.0.8",
    "@types/react": "^18.3.4",
    "@types/react-dom": "^18.3.0",
    "@typescript-eslint/eslint-plugin": "^7.7.1",
    "@typescript-eslint/parser": "^7.7.1",
    "@vitejs/plugin-react": "^4.3.1",
    "eslint": "^8.57.0",
    "eslint-plugin-react-hooks": "^4.6.0",
    "eslint-plugin-react-refresh": "^0.4.7",
    "typescript": "^5.4.5",
    "vite": "^5.4.0"
  }
}
```

**Key Configuration Points:**
- `name`: Follow the `@acme/module-[name]` pattern
- `workspace:*`: Use workspace dependencies for shared packages
- Include all necessary React and TypeScript dependencies
- Include Module Federation Vite plugin

---

## Step 3: Configure Vite with Module Federation

Create `apps/module-analytics/vite.config.ts`:

```typescript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { federation } from "@module-federation/vite";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "analytics",
      filename: "remoteEntry.js",
      exposes: {
        "./Module": "./src/Module.tsx"
      },
      shared: {
        react: {
          singleton: true,
          requiredVersion: "^18.3.1"
        },
        "react-dom": {
          singleton: true,
          requiredVersion: "^18.3.1"
        },
        "react-router-dom": {
          singleton: true,
          requiredVersion: "^6.26.1"
        },
        "@acme/ui": {
          singleton: true
        },
        "@acme/shared": {
          singleton: true
        }
      }
    })
  ],
  server: { 
    port: 5176  // Use next available port
  },
  build: {
    target: "esnext",
    cssCodeSplit: true,
    modulePreload: false // Important for Module Federation
  }
});
```

**Configuration Breakdown:**
- `name`: Module federation name (should match your module)
- `filename`: Always use "remoteEntry.js"
- `exposes`: Expose your main Module component
- `shared`: Share dependencies with other modules
- `port`: Use unique port (5173=shell, 5174=lms, 5175=erp, 5176=analytics, etc.)

---

## Step 4: Create TypeScript Configuration

Create `apps/module-analytics/tsconfig.json`:

```json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "composite": true,
    "types": ["vite/client"]
  },
  "include": ["src/**/*"],
  "references": [
    { "path": "../../packages/shared" },
    { "path": "../../packages/ui" }
  ]
}
```

**Key Points:**
- Extends base TypeScript configuration
- Includes references to shared packages
- Enables composite builds for better performance

---

## Step 5: Create HTML Template

Create `apps/module-analytics/index.html`:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Analytics Module</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

---

## Step 6: Create Module Component (Federation Export)

Create `apps/module-analytics/src/Module.tsx`:

```tsx
import { Routes, Route, Link } from "react-router-dom";
import AnalyticsHome from "./pages/AnalyticsHome";
// Import other pages as needed

export default function Module() {
  return (
    <Routes>
      <Route index element={<AnalyticsHome />} />
      {/* Add more routes as needed */}
      <Route path="dashboard" element={<div>Analytics Dashboard</div>} />
      <Route path="reports" element={<div>Analytics Reports</div>} />
      <Route path="*" element={
        <div className="p-4">
          <h2 className="text-xl font-bold text-red-600 mb-2">
            Unknown Analytics Route
          </h2>
          <Link 
            to="/analytics" 
            className="text-blue-600 hover:text-blue-800 underline"
          >
            Back to Analytics Home
          </Link>
        </div>
      } />
    </Routes>
  );
}
```

**Important Notes:**
- This component is exported via Module Federation
- Use React Router for internal navigation
- Always include a catch-all route for unknown paths
- Use relative paths within the module

---

## Step 7: Create Standalone Application

Create `apps/module-analytics/src/main.tsx`:

```tsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

Create `apps/module-analytics/src/App.tsx`:

```tsx
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "@acme/ui";
import Module from "./Module";

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter basename="/analytics">
        <div className="min-h-screen bg-gray-50">
          <header className="bg-white shadow">
            <div className="max-w-7xl mx-auto py-6 px-4">
              <h1 className="text-3xl font-bold text-gray-900">
                Analytics Module
              </h1>
              <nav className="mt-4">
                <div className="flex space-x-4">
                  <a href="/analytics" className="text-blue-600 hover:text-blue-800">
                    Home
                  </a>
                  <a href="/analytics/dashboard" className="text-blue-600 hover:text-blue-800">
                    Dashboard
                  </a>
                  <a href="/analytics/reports" className="text-blue-600 hover:text-blue-800">
                    Reports
                  </a>
                </div>
              </nav>
            </div>
          </header>
          <main className="max-w-7xl mx-auto py-6 px-4">
            <Module />
          </main>
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
```

**Key Features:**
- Standalone application for independent development
- Uses shared UI components and theme
- Includes navigation for testing
- Uses basename for proper routing

---

## Step 8: Create Sample Pages

Create `apps/module-analytics/src/pages/AnalyticsHome.tsx`:

```tsx
import { Card, Button } from "@acme/ui";
import { useAuth } from "@acme/shared";

export default function AnalyticsHome() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Analytics Dashboard
        </h2>
        <p className="text-gray-600 mb-6">
          Welcome to the Analytics module, {user?.name || 'User'}!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card title="Page Views" className="p-6">
          <div className="text-3xl font-bold text-blue-600 mb-2">
            12,345
          </div>
          <p className="text-gray-600">Total page views this month</p>
        </Card>

        <Card title="Users" className="p-6">
          <div className="text-3xl font-bold text-green-600 mb-2">
            1,234
          </div>
          <p className="text-gray-600">Active users this month</p>
        </Card>

        <Card title="Conversion Rate" className="p-6">
          <div className="text-3xl font-bold text-purple-600 mb-2">
            3.4%
          </div>
          <p className="text-gray-600">Average conversion rate</p>
        </Card>
      </div>

      <div className="flex space-x-4">
        <Button onClick={() => window.location.href = '/analytics/dashboard'}>
          View Dashboard
        </Button>
        <Button 
          variant="secondary" 
          onClick={() => window.location.href = '/analytics/reports'}
        >
          Generate Report
        </Button>
      </div>
    </div>
  );
}
```

---

## Step 9: Install Dependencies

```bash
# From project root
cd ../..

# Install dependencies for the new module
npm install

# Install Module Federation plugin specifically for the new module
npm install @module-federation/vite -w apps/module-analytics --save-dev
```

---

## Step 10: Update Shell Application Configuration

### 10.1 Update Vite Configuration

Edit `apps/shell/vite.config.ts`:

```typescript
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { federation } from "@module-federation/vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  // Add your new remote
  const lmsRemote =
    env.VITE_LMS_REMOTE ?? env.VITE_LMS_REMOTE_DEV ?? "http://localhost:5174/assets/remoteEntry.js";
  const erpRemote =
    env.VITE_ERP_REMOTE ?? env.VITE_ERP_REMOTE_DEV ?? "http://localhost:5175/assets/remoteEntry.js";
  const analyticsRemote =
    env.VITE_ANALYTICS_REMOTE ?? env.VITE_ANALYTICS_REMOTE_DEV ?? "http://localhost:5176/assets/remoteEntry.js";

  return {
    plugins: [
      react(),
      federation({
        name: "shell",
        remotes: {
          lms: lmsRemote,
          erp: erpRemote,
          analytics: analyticsRemote  // Add this line
        },
        shared: {
          react: {
            singleton: true,
            requiredVersion: "^18.3.1"
          },
          "react-dom": {
            singleton: true,
            requiredVersion: "^18.3.1"
          },
          "react-router-dom": {
            singleton: true,
            requiredVersion: "^6.26.1"
          },
          "@acme/ui": {
            singleton: true
          },
          "@acme/shared": {
            singleton: true
          }
        }
      })
    ],
    server: { port: 5173 },
    build: {
      target: "esnext",
      cssCodeSplit: true,
      modulePreload: false,
      rollupOptions: { output: { manualChunks: undefined } }
    }
  };
});
```

### 10.2 Update Route Configuration

Edit `apps/shell/src/routes.tsx`:

```tsx
import React, { lazy } from "react";
import { Route } from "react-router-dom";

// Remote module components (types declared in remotes.d.ts)
const LmsModule = lazy(() => import("lms/Module"));
const ErpModule = lazy(() => import("erp/Module"));
const AnalyticsModule = lazy(() => import("analytics/Module")); // Add this line

const AppRoutes = (
  <>
    <Route path="/lms/*" element={<LmsModule />} />
    <Route path="/erp/*" element={<ErpModule />} />
    <Route path="/analytics/*" element={<AnalyticsModule />} /> {/* Add this line */}
  </>
);

export default AppRoutes;
```

### 10.3 Update Type Declarations

Edit `apps/shell/src/remotes.d.ts`:

```typescript
declare module "lms/Module" {
  const Module: React.ComponentType;
  export default Module;
}

declare module "erp/Module" {
  const Module: React.ComponentType;
  export default Module;
}

// Add this declaration
declare module "analytics/Module" {
  const Module: React.ComponentType;
  export default Module;
}
```

### 10.4 Update Navigation

Edit `apps/shell/src/components/Nav.tsx`:

```tsx
import { Link } from "react-router-dom";

export default function Nav() {
  return (
    <nav className="bg-white shadow">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center">
              <h1 className="text-xl font-bold">MaaS Shell</h1>
            </div>
            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
              <Link
                to="/"
                className="border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm"
              >
                Home
              </Link>
              <Link
                to="/lms"
                className="border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm"
              >
                LMS
              </Link>
              <Link
                to="/erp"
                className="border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm"
              >
                ERP
              </Link>
              <Link
                to="/analytics"
                className="border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm"
              >
                Analytics
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
```

---

## Step 11: Testing Your New Module

### 11.1 Test Standalone Module

```bash
# Start only the new module
cd apps/module-analytics
npm run dev

# Visit http://localhost:5176
```

### 11.2 Test Integration with Shell

```bash
# From project root
npm run dev

# Visit http://localhost:5173
# Navigate to /analytics to test the new module
```

### 11.3 Verify Module Federation

1. Open browser dev tools
2. Go to Network tab
3. Navigate to your module
4. Verify `remoteEntry.js` is loaded from port 5176

---

## Step 12: Update Deployment Configuration

### 12.1 Update Nginx Configuration

Edit `deploy/nginx/nginx.conf`:

```nginx
# Add new server block for analytics module
server {
  listen 80;
  server_name analytics.example.com;

  location / {
    proxy_pass http://module-analytics:5176;
    proxy_set_header Host $host;
  }
}
```

### 12.2 Update Docker Compose

Edit `docker-compose.yml`:

```yaml
services:
  # Add analytics module service
  module-analytics:
    build:
      context: .
      dockerfile: apps/module-analytics/Dockerfile
    networks:
      - maas-network

  # Update shell environment variables
  shell:
    environment:
      - VITE_ANALYTICS_REMOTE=http://module-analytics/assets/remoteEntry.js
```

---

## Step 13: Environment Variables

### 13.1 Development Environment

Add to `.env.development`:

```bash
VITE_ANALYTICS_REMOTE_DEV=http://localhost:5176/assets/remoteEntry.js
```

### 13.2 Production Environment

Add to `.env.production`:

```bash
VITE_ANALYTICS_REMOTE=https://analytics.your-domain.com/assets/remoteEntry.js
```

---

## Common Issues and Solutions

### Issue 1: Module Not Loading
**Problem**: Module doesn't appear in shell application

**Solution**:
1. Check if the module dev server is running on correct port
2. Verify the remote URL in shell's vite.config.ts
3. Check browser console for federation errors
4. Ensure the Module component is properly exported

### Issue 2: TypeScript Errors
**Problem**: TypeScript can't find module types

**Solution**:
1. Add module declaration to `remotes.d.ts`
2. Restart TypeScript server in VS Code
3. Verify shared package references in tsconfig.json

### Issue 3: Shared Dependencies Not Working
**Problem**: Multiple React instances or shared state issues

**Solution**:
1. Verify all modules use same React version
2. Check singleton configuration in vite.config.ts
3. Ensure shared packages are marked as singleton

### Issue 4: Routing Issues
**Problem**: Navigation between modules not working

**Solution**:
1. Check route paths in shell routes.tsx
2. Verify basename in standalone app
3. Ensure catch-all routes are properly configured

---

## Checklist for New Module

- [ ] Directory structure created
- [ ] package.json configured with correct dependencies
- [ ] vite.config.ts configured with Module Federation
- [ ] TypeScript configuration extends base config
- [ ] Module component created and exports properly
- [ ] Standalone app works independently
- [ ] Shell application updated with new remote
- [ ] Routes added to shell routing
- [ ] Type declarations added
- [ ] Navigation updated
- [ ] Environment variables configured
- [ ] Deployment configuration updated
- [ ] Module tested standalone
- [ ] Module tested in shell integration
- [ ] No console errors in browser
- [ ] Module Federation working correctly

---

## Next Steps

1. **Add More Pages**: Create additional pages in the `src/pages` directory
2. **Add Components**: Create reusable components in `src/components`
3. **Add State Management**: Implement module-specific state management
4. **Add API Integration**: Connect to backend services using shared API client
5. **Add Tests**: Write unit and integration tests for your module
6. **Optimize Performance**: Implement code splitting and lazy loading
7. **Add Monitoring**: Implement error tracking and analytics

---

## Best Practices

1. **Keep modules focused**: Each module should represent a distinct business domain
2. **Minimize inter-module dependencies**: Modules should be as independent as possible
3. **Use shared packages**: Leverage @acme/ui and @acme/shared for common functionality
4. **Follow naming conventions**: Use consistent naming for components, files, and routes
5. **Document your module**: Add README and documentation for complex modules
6. **Test thoroughly**: Test both standalone and integrated scenarios
7. **Monitor performance**: Keep bundle sizes reasonable and loading times fast

This completes the step-by-step guide for creating a new module in your React MaaS architecture!
