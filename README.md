# 🎓 InternAlloc - Internship Allocation System

> A modern, intelligent internship allocation system built with React, TypeScript, and cutting-edge web technologies.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![React](https://img.shields.io/badge/React-18+-61DAFB.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-3178C6.svg)
![Tailwind](https://img.shields.io/badge/Tailwind-3+-06B6D4.svg)
![Vite](https://img.shields.io/badge/Vite-5+-646CFF.svg)

A modern, production-ready React + TypeScript frontend application for managing internship allocations with role-based access control, real-time analytics, and seamless API integration.

## 🛠️ Technology Stack

- **Framework**: React 19+ with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + Shadcn/UI components
- **State Management**: Zustand + React Query (TanStack Query)
- **Routing**: React Router v6
- **Authentication**: JWT (localStorage)
- **API Layer**: Axios with interceptors
- **Charts**: Recharts
- **Forms**: React Hook Form + Zod validation
- **Animations**: Framer Motion
- **Icons**: Lucide React

## 📁 Project Structure

```
src/
├── api/              # Axios setup + API service functions
│   ├── index.ts      # Base API configuration
│   ├── auth.ts       # Authentication endpoints
│   ├── student.ts    # Student management
│   ├── internship.ts # Internship management
│   ├── application.ts# Application management
│   └── allocation.ts # Allocation engine
├── hooks/            # Custom React hooks
│   ├── useAuth.ts    # Authentication hooks
│   ├── useStudent.ts # Student data hooks
│   └── useInternship.ts # Internship hooks
├── components/       # Reusable UI components
│   └── ui/          # Shadcn/UI components
├── layouts/          # Layout components
│   └── DashboardLayout.tsx
├── pages/            # Route pages
│   ├── LandingPage.tsx
│   ├── LoginPage.tsx
│   ├── SignupPage.tsx
│   ├── student/     # Student pages
│   └── hr/          # HR/Admin pages
├── routes/           # Route protection
│   └── RequireAuth.tsx
├── store/            # Global state management
│   ├── auth.ts      # Authentication store
│   └── theme.ts     # Theme store
├── utils/            # Utility functions
│   ├── schemas.ts   # Zod validation schemas
│   └── cn.ts        # Class name utility
├── types/            # TypeScript type definitions
└── App.tsx          # Main app component
```

## 🚀 Features

### 🔐 Authentication & Authorization
- JWT-based authentication
- Role-based access control (Student, HR, Admin)
- Auto token refresh
- Protected routes with role validation

### 👨‍🎓 Student Features
- **Dashboard**: Application status, profile completion, quick actions
- **Profile Management**: Complete profile with skills, GPA, resume
- **Browse Internships**: Search, filter, and apply to opportunities
- **My Applications**: Track application status and history
- **My Allocations**: View allocation results

### 👔 HR/Admin Features
- **Dashboard**: Overview statistics and quick actions
- **Student Management**: View, search, filter, bulk import students
- **Internship Management**: Create and manage internship postings
- **Application Management**: Review and process applications
- **Allocation Engine**: Run smart allocation algorithm
- **Analytics**: Charts and insights on allocation success

### 🎨 UI/UX Features
- **Glassmorphism Design**: Modern glass-like cards with backdrop blur
- **Dark/Light Theme**: System preference detection with manual toggle
- **Responsive Design**: Mobile-first approach
- **Smooth Animations**: Framer Motion page transitions
- **Loading States**: Elegant loading spinners and skeletons
- **Error Handling**: Toast notifications and error boundaries

## 📋 Prerequisites

- Node.js 20.19+ or 22.12+ (current project built with 20.18.0 - upgrade recommended)
- npm or yarn package manager
- Backend API server running on port 8000 (configurable)

## 🔧 Installation & Setup

1. **Clone and navigate to the project**:
   ```bash
   cd "New Frontend"
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment**:
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and update the API base URL:
   ```env
   VITE_API_BASE_URL=http://localhost:8000/api
   ```

4. **Start development server**:
   ```bash
   npm run dev
   ```

5. **Build for production**:
   ```bash
   npm run build
   ```

## 🌐 API Integration

The application expects the following API endpoints:

### Authentication
- `POST /auth/login` - User login
- `POST /auth/signup` - User registration
- `POST /auth/refresh` - Token refresh
- `GET /auth/me` - Get current user

### Students
- `GET /students/me/profile` - Get student profile
- `PUT /students/me/profile` - Update student profile
- `GET /students/` - List students (HR/Admin)
- `POST /students/bulk-import` - Bulk import (HR/Admin)

### Internships
- `GET /internships/` - List internships
- `POST /internships/` - Create internship (HR/Admin)
- `POST /internships/:id/apply` - Apply to internship

### Applications
- `GET /applications/my-applications` - Student applications
- `GET /applications/` - All applications (HR/Admin)
- `PATCH /applications/:id/status` - Update status (HR/Admin)

### Allocations
- `POST /allocation/start` - Start allocation (HR/Admin)
- `GET /allocation/status` - Check allocation status
- `GET /allocations/my-allocations` - Student allocations

## 🎯 Usage

### For Students
1. **Sign up** with student role
2. **Complete profile** with academic details and skills
3. **Browse internships** and apply to relevant opportunities
4. **Track applications** and view status updates
5. **Check allocations** once the process is complete

### For HR/Admin
1. **Sign up** with HR/Admin role
2. **Create internships** with detailed requirements
3. **Manage student applications** and review profiles
4. **Run allocation engine** to match students with internships
5. **View analytics** and download reports

## 🔒 Security Features

- JWT tokens stored securely in localStorage
- Automatic token refresh on expiry
- Role-based route protection
- API request/response interceptors
- Input validation with Zod schemas

## 🎨 Theming

The application supports both light and dark themes with:
- System preference detection
- Manual theme toggle
- CSS custom properties for colors
- Tailwind dark mode classes

## 📱 Responsive Design

- Mobile-first approach
- Responsive navigation with mobile sidebar
- Adaptive layouts for different screen sizes
- Touch-friendly interface elements

## 🚀 Performance Optimizations

- React Query for efficient data fetching and caching
- Lazy loading for route components
- Optimized bundle splitting
- Image optimization
- Efficient re-renders with proper React patterns

## 🧪 Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Style
- TypeScript for type safety
- ESLint for code linting
- Prettier for code formatting
- Consistent import ordering

## 🔧 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_BASE_URL` | Backend API base URL | `http://localhost:8000/api` |
| `VITE_APP_NAME` | Application name | `InternAlloc` |
| `VITE_ENABLE_DEVTOOLS` | Enable React Query devtools | `true` |

## 🤝 Contributing

1. Follow the existing code structure and patterns
2. Use TypeScript for all new components
3. Add proper error handling and loading states
4. Test on both desktop and mobile devices
5. Ensure accessibility compliance

## 📄 License

This project is licensed under the MIT License.

## 🆘 Troubleshooting

### Node.js Version Warning
If you see Node.js version warnings, upgrade to Node.js 20.19+ or 22.12+ for optimal performance.

### API Connection Issues
1. Ensure the backend server is running
2. Check the `VITE_API_BASE_URL` in your `.env` file
3. Verify CORS settings on the backend

### Build Issues
1. Clear node_modules and reinstall: `rm -rf node_modules package-lock.json && npm install`
2. Check for TypeScript errors: `npm run type-check`
3. Ensure all dependencies are compatible

---

Built with ❤️ for efficient internship management
```
