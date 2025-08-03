# Overview

SocialFlow is an advanced bilingual social media management platform that enables users to create, schedule, and manage social media content across multiple platforms. Built with modern web technologies, it provides AI-powered content suggestions, comprehensive analytics, team collaboration features, and a unified interface for managing social media presence across 13 major platforms including Facebook, Instagram, Twitter, LinkedIn, TikTok, and YouTube.

The application serves as a centralized hub for social media marketing teams and content creators, offering features like smart scheduling, multi-platform posting, engagement tracking, and collaborative content management. It integrates with the Ayrshare API to provide seamless cross-platform social media management through a single interface.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend is built as a Single Page Application (SPA) using React 18+ with TypeScript for type safety. The architecture follows a component-based design pattern using modern React patterns and hooks for state management. Vite is used as the build tool for fast development and optimized production builds.

**UI Framework**: The application uses shadcn/ui components built on top of Radix UI primitives, providing accessible and customizable UI components. Tailwind CSS handles styling with a design system that supports both light and dark themes, implemented through CSS custom properties.

**State Management**: React Query (TanStack Query) manages server state, providing caching, background updates, and optimistic updates. Local state is handled through React's built-in useState and useContext hooks.

**Routing**: Wouter provides lightweight client-side routing without the complexity of React Router, suitable for the SPA architecture.

**Internationalization**: Custom i18n implementation supports English and Thai languages with a translation system that allows for dynamic language switching.

## Backend Architecture
The backend follows a Node.js/Express architecture with TypeScript, providing RESTful APIs for the frontend. The server is designed to handle authentication, data persistence, and integration with external services.

**API Design**: RESTful endpoints handle CRUD operations for posts, user management, analytics, and settings. The API layer includes proper error handling, validation using Zod schemas, and middleware for authentication and logging.

**Authentication**: Replit's OpenID Connect (OIDC) authentication system provides secure user authentication with session management. Sessions are stored in PostgreSQL using connect-pg-simple for persistence across server restarts.

**Service Layer**: Modular service architecture separates business logic from API endpoints, with dedicated services for Ayrshare integration, analytics processing, and user management.

## Data Storage Solutions
**Primary Database**: PostgreSQL serves as the main database, accessed through Neon Database's serverless platform for scalability and managed hosting.

**ORM**: Drizzle ORM provides type-safe database operations with excellent TypeScript integration. The schema is defined in a shared location for use across frontend and backend.

**Database Schema**: Core entities include users, posts, user settings, analytics, and sessions. The schema supports multi-platform posting with array fields for platforms and media URLs.

**Migrations**: Drizzle Kit handles database migrations with the schema defined in TypeScript for type safety and version control.

## Authentication and Authorization
**Authentication Provider**: Replit's OIDC system handles user authentication with automatic session management and security features.

**Session Management**: Server-side sessions stored in PostgreSQL with configurable TTL (7 days default) and secure cookie configuration for production environments.

**Authorization**: Role-based access control through user settings and preferences, with middleware protecting authenticated routes.

# External Dependencies

## Social Media API Integration
**Ayrshare API**: Primary integration for multi-platform social media management, supporting 13 platforms including Facebook, Instagram, Twitter/X, LinkedIn, TikTok, YouTube, Pinterest, Reddit, Snapchat, Telegram, Google Business, and Bluesky. Handles post creation, scheduling, analytics retrieval, and content management across all platforms.

**API Configuration**: Supports both personal API keys and Business/Enterprise profile keys for multi-client management.

## Database and Infrastructure
**Neon Database**: Serverless PostgreSQL hosting with connection pooling and automatic scaling. Provides the DATABASE_URL for Drizzle ORM configuration.

**Replit Platform**: Development and hosting environment with built-in authentication, deployment, and collaboration features.

## Frontend Dependencies
**React Ecosystem**: React 18+ with TypeScript, React Query for server state, and React Hook Form for form management with Zod validation.

**UI and Styling**: Tailwind CSS for utility-first styling, shadcn/ui component library, Radix UI primitives for accessible components, and Lucide React for icons.

**Development Tools**: Vite for build tooling with hot module replacement, ESBuild for production builds, and PostCSS for CSS processing.

## Backend Dependencies
**Express Framework**: Web server framework with middleware for authentication, logging, and error handling.

**WebSocket Support**: Real-time features using the 'ws' library for live updates and collaboration.

**Utility Libraries**: Axios for HTTP requests, date-fns for date manipulation, and various utility packages for enhanced functionality.

## Development and Deployment
**TypeScript**: Full-stack TypeScript implementation with shared types and schemas.

**Build System**: Vite for frontend bundling and ESBuild for backend compilation, with separate development and production configurations.

**Environment Management**: Environment variables for database connections, API keys, session secrets, and platform configuration.