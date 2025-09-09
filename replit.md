# Overview

This is a full-stack React application built with TypeScript, featuring a modern coming-soon/landing page for "WLS Farms". The application is structured as a monorepo with a Vite-powered React frontend and Express.js backend, using Drizzle ORM for database operations with PostgreSQL. The project implements a clean architecture with shared schemas between client and server, comprehensive UI components from shadcn/ui, and includes features like email signup functionality with a countdown timer.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript, built using Vite for fast development and optimized production builds
- **UI Library**: shadcn/ui components built on top of Radix UI primitives, providing accessible and customizable components
- **Styling**: Tailwind CSS with custom CSS variables for theming, supporting both light and dark modes
- **State Management**: React Query (@tanstack/react-query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Animations**: Framer Motion for smooth animations and transitions
- **Form Handling**: React Hook Form with Zod validation resolvers

## Backend Architecture
- **Framework**: Express.js with TypeScript, using ES modules
- **Database Layer**: Drizzle ORM with PostgreSQL dialect, configured for Neon Database
- **Schema Validation**: Zod schemas for runtime type checking and validation
- **API Design**: RESTful endpoints with proper error handling and response formatting
- **Development**: Hot reload enabled with tsx for TypeScript execution

## Data Storage Solutions
- **Database**: PostgreSQL (configured for Neon Database via connection string)
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema Management**: Shared schema definitions between client and server in `/shared` directory
- **Migrations**: Drizzle Kit for database schema migrations with output to `/migrations` directory

## Authentication and Authorization
- **Current State**: Basic session handling infrastructure present (connect-pg-simple dependency)
- **User Management**: User schema defined with username/password fields, ready for implementation
- **Storage Interface**: Abstracted storage interface in server with in-memory implementation (MemStorage class)

# External Dependencies

## Core Technologies
- **Database**: PostgreSQL via Neon Database (@neondatabase/serverless)
- **UI Framework**: Radix UI components for accessible primitives
- **Validation**: Zod for schema validation and type safety
- **HTTP Client**: Native Fetch API with custom wrapper for API requests

## Development Tools
- **Build System**: Vite for frontend bundling and development server
- **Type Checking**: TypeScript with strict configuration
- **CSS Framework**: Tailwind CSS with PostCSS for processing
- **Database Management**: Drizzle Kit for migrations and schema management

## Third-Party Services
- **Fonts**: Google Fonts (Inter, Oswald, Architects Daughter, DM Sans, Fira Code, Geist Mono)
- **Replit Integration**: Development environment optimizations for Replit platform
- **Session Storage**: PostgreSQL-based session store (connect-pg-simple)

## Key Libraries
- **Animation**: Framer Motion for UI animations
- **Date Handling**: date-fns for date manipulation in countdown functionality
- **Utility**: clsx and class-variance-authority for conditional CSS classes
- **Icons**: Lucide React for consistent iconography