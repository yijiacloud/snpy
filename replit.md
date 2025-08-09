# QR Code Scanner Application

## Overview

This is a QR code scanner web application built with React and Express that specializes in parsing QR codes containing specific URL formats and converting them into a standardized format. The application focuses on scanning QR codes with URLs like `https://baodian.tal.com/mbxpp/#/downloadApp?sn=xxxxxxxxx` and converting the `sn` parameter into a `106xxxxxx` format by taking the last 6 digits.

The application provides both camera-based real-time scanning and image upload functionality, with a clean UI built using shadcn/ui components and Tailwind CSS.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Components**: shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with a custom design system using CSS variables
- **State Management**: React hooks with custom hooks for scan history management
- **Routing**: Wouter for lightweight client-side routing
- **Data Fetching**: TanStack React Query for server state management

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Development Setup**: Full-stack development with Vite integration for HMR
- **Storage Interface**: Abstracted storage layer with in-memory implementation (expandable to database)
- **API Structure**: RESTful API design with `/api` prefix routing

### Core Features
- **QR Code Scanning**: 
  - Camera-based real-time scanning using @zxing/library
  - Image upload scanning support
  - URL parsing and validation for specific format
  - SN parameter extraction and conversion logic
- **History Management**: Local storage-based scan history with duplicate prevention
- **User Interface**: Responsive design with mobile-first approach
- **Internationalization**: Chinese language interface with instructional content

### Database Schema
- **Scan Results Table**: Stores original URLs, extracted SN values, converted results, and timestamps
- **Schema Validation**: Drizzle-zod integration for type-safe database operations
- **Database ORM**: Drizzle ORM configured for PostgreSQL

### Component Architecture
- **Modular Components**: Separation of concerns with dedicated components for scanning, results, history, and instructions
- **Custom Hooks**: Reusable logic for toast notifications, mobile detection, and scan history management
- **UI Utilities**: Centralized utility functions for styling and common operations

## External Dependencies

### Core Framework Dependencies
- **React**: Frontend framework with TypeScript support
- **Express**: Backend web framework
- **Vite**: Build tool and development server
- **Wouter**: Lightweight routing library

### UI and Styling
- **Tailwind CSS**: Utility-first CSS framework
- **shadcn/ui**: Pre-built component library
- **Radix UI**: Headless UI component primitives
- **Lucide React**: Icon library
- **class-variance-authority**: Utility for creating variant-based component APIs

### QR Code Processing
- **@zxing/library**: QR code scanning and decoding library

### Database and Validation
- **Drizzle ORM**: Type-safe database toolkit
- **@neondatabase/serverless**: Serverless PostgreSQL client
- **Zod**: Schema validation library
- **drizzle-zod**: Integration between Drizzle and Zod

### Development Tools
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **@replit/vite-plugin-cartographer**: Replit-specific development tooling
- **TypeScript**: Static type checking
- **PostCSS**: CSS processing with Autoprefixer

### State Management and Data Fetching
- **@tanstack/react-query**: Server state management
- **React Hook Form**: Form handling with validation
- **@hookform/resolvers**: Validation resolvers for React Hook Form

### Session Management
- **connect-pg-simple**: PostgreSQL session store for Express sessions

### Utility Libraries
- **date-fns**: Date manipulation and formatting
- **clsx**: Conditional className utility
- **nanoid**: Unique ID generation