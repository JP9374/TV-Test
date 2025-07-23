# Project Overview

This is a full-stack web application built with a modern TypeScript stack, featuring a React frontend with shadcn/ui components and an Express.js backend. The application uses Drizzle ORM for database management with PostgreSQL as the database provider.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

The application follows a monorepo structure with clear separation between client-side and server-side code:

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **UI Library**: shadcn/ui components built on top of Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Build Tool**: Vite for fast development and optimized builds

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Runtime**: Node.js with ESM modules
- **API Design**: RESTful API with `/api` prefix
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL (configured for Neon Database)

## Key Components

### Database Layer
- **Schema Definition**: Centralized in `shared/schema.ts` using Drizzle schema
- **User Model**: Basic user entity with id, username, and password fields
- **Validation**: Zod schemas generated from Drizzle for type safety
- **Storage Interface**: Abstracted storage layer with in-memory implementation for development

### API Layer
- **Route Registration**: Centralized route management in `server/routes.ts`
- **Error Handling**: Global error middleware for consistent error responses
- **Logging**: Custom request/response logging for API endpoints
- **CORS**: Configured for credential-based authentication

### Frontend Components
- **Component Library**: Comprehensive set of shadcn/ui components
- **Form Handling**: React Hook Form with Zod resolvers
- **Query Management**: TanStack Query with custom API request utilities
- **Responsive Design**: Mobile-first approach with Tailwind CSS

## Data Flow

1. **Client Requests**: Frontend makes HTTP requests to `/api` endpoints
2. **API Processing**: Express server processes requests through registered routes
3. **Database Operations**: Storage interface handles CRUD operations via Drizzle ORM
4. **Response Handling**: JSON responses with consistent error formatting
5. **State Updates**: TanStack Query manages client-side cache updates

## External Dependencies

### Production Dependencies
- **Database**: Neon Database (@neondatabase/serverless)
- **UI Components**: Extensive Radix UI component collection
- **Styling**: Tailwind CSS with class-variance-authority for component variants
- **Forms**: React Hook Form with Hookform resolvers
- **Date Handling**: date-fns for date manipulation
- **Session Management**: connect-pg-simple for PostgreSQL session storage

### Development Dependencies
- **Build Tools**: Vite, esbuild for production builds
- **TypeScript**: Full TypeScript support across the stack
- **Development Experience**: Replit-specific plugins for enhanced development

## Deployment Strategy

### Development Mode
- **Frontend**: Vite dev server with HMR and error overlays
- **Backend**: tsx for TypeScript execution with automatic restarts
- **Database**: Migrations handled via Drizzle Kit

### Production Build
- **Frontend**: Vite build to `dist/public` directory
- **Backend**: esbuild bundle to `dist/index.js`
- **Static Serving**: Express serves built frontend assets
- **Database**: PostgreSQL via environment variable configuration

### Configuration Management
- **Environment Variables**: DATABASE_URL for database connection
- **Path Aliases**: Configured for clean imports (@, @shared, @assets)
- **Module Resolution**: ESM-first with proper TypeScript configuration

The architecture prioritizes type safety, developer experience, and maintainability while providing a solid foundation for full-stack web application development.