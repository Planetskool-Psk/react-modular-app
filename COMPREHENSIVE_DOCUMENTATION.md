# Modular Frontend Application

A comprehensive, scalable frontend application built with **React**, **TypeScript**, and **Turborepo**. This project demonstrates modern microfrontend architecture with three core standalone modules: Authentication, User Dashboard, and Course Management.

## 🏗️ Architecture Overview

This application follows a **modular monorepo** structure where each module is completely independent but can be integrated seamlessly. The architecture promotes:

- **Modularity**: Each module can be developed, tested, and deployed independently
- **Scalability**: Easy to add new modules or scale existing ones
- **Reusability**: Shared components and utilities across modules
- **Type Safety**: Full TypeScript support throughout the application

## 📁 Project Structure

```
react-maas-npm-skeleton/
├── apps/
│   ├── shell/                    # Main app shell (navigation, routing)
│   ├── module-auth/              # Authentication module
│   ├── module-dashboard/         # User dashboard module  
│   ├── module-courses/           # Course management module
│   ├── module-lms/              # Learning management (existing)
│   └── module-erp/              # ERP module (existing)
├── packages/
│   ├── shared/                  # Shared utilities, auth, API
│   └── ui/                      # Shared UI components
└── deploy/
    └── nginx/                   # Deployment configuration
```

## 🚀 Core Modules

### 1. Authentication Module (`module-auth`)
**Port: 5001** | **Route: `/auth/*`**

Complete authentication system with modern UX patterns:

- **Login Page** (`/auth/login`)
  - Email + Password authentication
  - Form validation with Zod schemas
  - Error handling and loading states
  - Redirect to dashboard on success

- **Registration Page** (`/auth/register`)
  - New user signup with name, email, password
  - Password confirmation validation
  - Automatic login after successful registration

- **Forgot Password** (`/auth/forgot-password`)
  - Password reset email flow
  - Success confirmation screen

**Features:**
- 🔐 Secure form validation
- 🎨 Responsive design with Tailwind CSS
- 🔄 Loading states and error handling
- 📱 Mobile-friendly interface
- 🚀 Mock API integration ready

### 2. User Dashboard (`module-dashboard`)
**Port: 5002** | **Route: `/dashboard/*`**

Comprehensive user dashboard with navigation and stats:

- **Dashboard Home** (`/dashboard`)
  - Welcome message with user info
  - Course enrollment statistics
  - Quick action cards (Browse Courses, My Learning, etc.)
  - Recent activity feed
  - Learning progress overview

- **Profile Page** (`/dashboard/profile`)
  - Editable user information
  - Profile picture upload
  - Account statistics
  - Member since information

- **Settings Page** (`/dashboard/settings`)
  - Notification preferences (Email, Push, Course reminders)
  - Security settings (2FA, Private profile)
  - Appearance settings (Dark mode)
  - Password change functionality

**Features:**
- 📊 Dashboard with real-time stats
- 👤 Complete profile management
- ⚙️ Granular settings control
- 🎯 Quick actions and navigation
- 📈 Activity tracking

### 3. Course Management (`module-courses`)
**Port: 5003** | **Route: `/courses/*`**

Full-featured course management system:

- **Course List** (`/courses`)
  - Grid layout with course cards
  - Search by title, description, instructor
  - Filter by difficulty level (Beginner, Intermediate, Advanced)
  - Course statistics overview
  - Create new course button

- **Course Details** (`/courses/course/:id`)
  - Complete course information
  - Instructor details and ratings
  - Enrollment functionality
  - Course meta information (duration, students, dates)
  - What you'll learn section
  - Edit and delete options

- **Create Course** (`/courses/create`)
  - Comprehensive course creation form
  - Title, description, instructor, duration
  - Difficulty level selection
  - Price setting
  - Tag management (add/remove tags)
  - Form validation and error handling

- **Edit Course** (`/courses/edit/:id`)
  - Pre-populated form with existing course data
  - Same functionality as create course
  - Update existing course information

**Features:**
- 🔍 Advanced search and filtering
- 📚 Complete CRUD operations
- 🏷️ Tag-based categorization
- 💰 Pricing management
- 📊 Course analytics
- 🎓 Enrollment tracking

## 🛠️ Technology Stack

### Frontend
- **React 18.2** - Modern React with hooks and suspense
- **TypeScript 5.4** - Full type safety and IntelliSense
- **React Router DOM 6.23** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Vite 5.2** - Fast build tool and dev server

### Form Management & Validation
- **React Hook Form 7.51** - Performant forms with easy validation
- **Zod 3.23** - TypeScript-first schema validation
- **@hookform/resolvers** - Integration between React Hook Form and Zod

### State Management
- **React Context API** - Built-in state management for authentication
- **Custom hooks** - Reusable stateful logic

### Development Tools
- **Turborepo 2.0** - Monorepo build system
- **ESLint** - Code linting and quality
- **Prettier** - Code formatting
- **TypeScript compiler** - Type checking

## 🚀 Getting Started

### Prerequisites
- **Node.js 18.17.0+**
- **npm 10.8.2+**

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd react-maas-npm-skeleton
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development servers**
   ```bash
   # Start all modules simultaneously
   npm run dev
   ```

   This will start:
   - Shell app: http://localhost:5173
   - Auth module: http://localhost:5001  
   - Dashboard module: http://localhost:5002
   - Course module: http://localhost:5003

### Individual Module Development

You can also run individual modules for focused development:

```bash
# Authentication module only
cd apps/module-auth
npm run dev

# Dashboard module only  
cd apps/module-dashboard
npm run dev

# Course management module only
cd apps/module-courses
npm run dev
```

## 🎯 Usage Examples

### User Journey Flow

1. **Landing** → User visits `/` and gets redirected based on auth status
2. **Authentication** → `/auth/login` or `/auth/register` for new users
3. **Dashboard** → `/dashboard` shows personalized stats and quick actions
4. **Course Management** → `/courses` to browse, create, edit courses
5. **Profile Management** → `/dashboard/profile` and `/dashboard/settings`

### Module Integration

Each module can be used independently or integrated into the main shell:

```typescript
// Independent usage
import AuthModule from '@acme/module-auth';
import DashboardModule from '@acme/module-dashboard';
import CoursesModule from '@acme/module-courses';

// Integrated in shell
<Route path="/auth/*" element={<AuthModule />} />
<Route path="/dashboard/*" element={<DashboardModule />} />
<Route path="/courses/*" element={<CoursesModule />} />
```

## 🔧 Configuration

### Environment Variables
Each module supports environment-specific configuration:

```env
# Development
NODE_ENV=development
VITE_API_BASE_URL=http://localhost:3001/api

# Production  
NODE_ENV=production
VITE_API_BASE_URL=/api
```

### Module Ports
- **Shell**: 5173 (main application)
- **Auth**: 5001  
- **Dashboard**: 5002
- **Courses**: 5003
- **LMS**: 5174 (existing)
- **ERP**: 5175 (existing)

## 📝 API Integration

All modules are designed with **API-ready** mock services that can be easily replaced with real backend calls:

### Authentication Service
```typescript
// Mock implementation - replace with real API
const login = async (email: string, password: string) => {
  // Replace with: await api.post('/auth/login', { email, password })
  const response = await mockAuthAPI.login(email, password);
  return response;
};
```

### Course Service
```typescript
// Mock implementation - replace with real API  
const getAllCourses = async () => {
  // Replace with: await api.get('/courses')
  return mockCourseData;
};
```

## 🎨 Design System

### UI Components (`packages/ui`)
Shared, reusable components with consistent styling:

- **Button** - Primary, secondary, danger variants with size options
- **Card** - Container component with shadow and padding
- **Forms** - Input fields, textareas, selects with validation states
- **Navigation** - NavLink components with active states

### Styling Approach
- **Tailwind CSS** for utility-first styling
- **Component-level** styles for complex components
- **Responsive design** with mobile-first approach
- **Consistent spacing** and color palette

## 🔐 Authentication & Security

### Authentication Flow
1. **Login/Register** → Validates credentials and creates session
2. **Token Storage** → JWT tokens stored in localStorage
3. **Route Protection** → Private routes redirect unauthenticated users
4. **Auto-logout** → Clears session and redirects to login

### Security Features
- ✅ Form validation and sanitization
- ✅ XSS protection through React's built-in escaping
- ✅ Authentication state management
- ✅ Protected route components
- ✅ Secure token storage
- ✅ Password strength validation

## 📱 Responsive Design

All modules are fully responsive and tested across devices:

- **Mobile** (320px - 768px): Stack layout, touch-friendly buttons
- **Tablet** (768px - 1024px): Responsive grid, optimized navigation  
- **Desktop** (1024px+): Full layout with sidebar navigation

## 🧪 Testing Strategy

### Unit Testing (Ready for implementation)
```bash
npm run test          # Run all tests
npm run test:watch    # Watch mode
npm run test:coverage # Coverage report
```

### Module Testing
Each module can be tested independently:
```bash
cd apps/module-auth
npm run test
```

## 🚢 Deployment

### Build for Production
```bash
npm run build        # Build all modules
npm run preview      # Preview production build
```

### Docker Deployment
```bash
# Build and run with Docker
docker build -t frontend-app .
docker run -p 3000:80 frontend-app
```

### Nginx Configuration
See `deploy/nginx/nginx.conf` for production-ready server configuration.

## 🔄 Development Workflow

### Adding New Modules

1. **Create module directory**
   ```bash
   mkdir apps/module-newfeature
   cd apps/module-newfeature
   ```

2. **Setup package.json**
   ```json
   {
     "name": "@acme/module-newfeature",
     "dependencies": {
       "@acme/shared": "*",
       "@acme/ui": "*"
     }
   }
   ```

3. **Create Module component**
   ```typescript
   export default function NewFeatureModule() {
     return <Routes>{/* Your routes */}</Routes>;
   }
   ```

4. **Register in shell**
   ```typescript
   // apps/shell/src/routes.tsx
   <Route path="/newfeature/*" element={<NewFeatureModule />} />
   ```

### Code Standards
- **TypeScript** for all new code
- **ESLint** configuration enforcement
- **Prettier** for consistent formatting
- **Component naming** in PascalCase
- **File naming** in camelCase
- **Hinglish comments** for code explanation

## 🤝 Contributing

### Development Guidelines
1. Follow the established folder structure
2. Use TypeScript for type safety
3. Write responsive, accessible components
4. Include error handling and loading states
5. Add comments in Hinglish explaining complex logic
6. Test modules independently before integration

### Pull Request Process
1. Create feature branch from `main`
2. Develop and test your changes
3. Update documentation if needed
4. Submit PR with clear description
5. Ensure all checks pass

## 📈 Performance Optimization

### Code Splitting
- **Lazy loading** for all modules
- **Route-based** code splitting
- **Component-level** splitting for large components

### Bundle Optimization
- **Tree shaking** to eliminate dead code
- **Module federation** for shared dependencies
- **Asset optimization** for images and fonts

## 🐛 Troubleshooting

### Common Issues

**Module not loading**
- Check if module is registered in `apps/shell/src/routes.tsx`
- Verify module exports `default` component
- Ensure all dependencies are installed

**TypeScript errors**
- Run `npm run typecheck` to identify issues
- Check shared package versions
- Verify import paths are correct

**Build failures**
- Clear node_modules and reinstall
- Check for circular dependencies
- Verify all required environment variables

## 📚 Learning Resources

### Code Structure
- **Modular Architecture**: Each module is self-contained
- **Shared Packages**: Common utilities and components
- **Type Safety**: Full TypeScript integration
- **State Management**: Context API for authentication

### Hinglish Comments
The codebase includes helpful comments in Hinglish (Hindi + English) to explain functionality:

```typescript
// User authentication ke liye email aur password validate karte hain
const validateCredentials = (email: string, password: string) => {
  // Email format check karna hai
  if (!isValidEmail(email)) {
    throw new Error("Valid email address chahiye");
  }
}
```

## 🎯 Future Enhancements

### Planned Features
- [ ] **Real-time notifications** system
- [ ] **Advanced course analytics** dashboard  
- [ ] **Multi-language** support
- [ ] **Dark mode** theme switching
- [ ] **PWA** capabilities
- [ ] **Advanced search** with filters
- [ ] **Role-based access** control
- [ ] **API integration** with backend services

### Module Expansion
- [ ] **Chat/Messaging** module
- [ ] **Analytics** dashboard module
- [ ] **Payment** processing module
- [ ] **Notification** center module
- [ ] **File management** module

---

## 📄 License

This project is part of a learning platform demonstration. See LICENSE file for details.

## 👥 Support

For questions or support:
- Create an issue in the repository
- Check existing documentation
- Review code comments for implementation details

---

**Built with ❤️ using React, TypeScript, and modern frontend practices**
