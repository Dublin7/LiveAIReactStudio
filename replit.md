# LiveReact Studio

## Overview

LiveReact Studio is a browser-based IDE for live React development and preview. It provides a Monaco Editor-powered code editing experience with real-time preview capabilities, file management, and an integrated console. The application allows users to write React code, see live previews, and export projects as downloadable ZIP files.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for the UI layer
- Vite as the build tool and development server
- Wouter for client-side routing (lightweight alternative to React Router)

**UI Component System**
- shadcn/ui component library built on Radix UI primitives
- Tailwind CSS for styling with custom design tokens
- Design follows IDE patterns (VS Code, CodeSandbox inspired) for familiarity
- Dark theme as primary, light theme as secondary
- Custom color system using HSL with CSS variables for theme switching

**State Management**
- Zustand for global IDE state (file system, active files, console logs, theme)
- React Query (@tanstack/react-query) for server state management
- LocalStorage for project persistence

**Code Editor Integration**
- Monaco Editor (@monaco-editor/react) for code editing
- Babel Standalone for client-side JSX/React compilation
- Real-time code compilation and preview rendering in iframe
- File type detection for syntax highlighting (JavaScript, TypeScript, CSS, JSON, HTML)

**Layout System**
- react-resizable-panels for draggable panel resizing
- Three-panel layout: File Explorer | Code Editor | Preview Pane
- Collapsible console panel at bottom
- Responsive design with mobile breakpoint at 768px

**File System Model**
- Tree-based file structure with nested folders
- CRUD operations: create, read, update, delete, rename
- Path-based file identification
- In-memory file storage with localStorage persistence

**Preview System**
- Iframe-based sandboxed preview environment
- Console log interception from iframe to parent
- Error boundary handling
- Hot reload on code changes

**Export Functionality**
- JSZip for creating downloadable project archives
- Generates package.json with Vite configuration
- Preserves folder structure in exported ZIP

### Backend Architecture

**Server Framework**
- Express.js with TypeScript
- ESM (ES Modules) throughout the codebase
- Development server with Vite middleware integration
- Production build outputs to dist/public

**Development Environment**
- Vite HMR (Hot Module Replacement) integration
- Custom error overlay (@replit/vite-plugin-runtime-error-modal)
- Replit-specific plugins for development (cartographer, dev-banner)

**API Structure**
- RESTful API pattern with /api prefix
- Request logging middleware with response capture
- JSON and URL-encoded body parsing
- Raw body capture for verification purposes

**Storage Layer**
- Abstract IStorage interface for data operations
- In-memory storage implementation (MemStorage) for users
- Designed to be swappable with database implementation
- User schema with username/password fields

**Session Management**
- Express session support configured
- connect-pg-simple for PostgreSQL session store (when database is added)

### External Dependencies

**Database**
- Drizzle ORM configured for PostgreSQL
- Neon Database serverless driver (@neondatabase/serverless)
- Schema defined in shared/schema.ts for code sharing between client/server
- Migration system via drizzle-kit
- Currently using in-memory storage, database connection ready to activate

**UI Component Libraries**
- Radix UI primitives for accessible components (dialogs, dropdowns, tooltips, etc.)
- Monaco Editor for code editing
- Lucide React for icons
- react-resizable-panels for layout

**Build & Development Tools**
- TypeScript for type safety
- Vite for bundling and dev server
- esbuild for server-side bundling
- PostCSS with Tailwind CSS and Autoprefixer

**Utility Libraries**
- Babel Standalone for runtime JSX compilation
- JSZip for project export
- file-saver for download functionality
- Zod for schema validation (with drizzle-zod integration)
- class-variance-authority and clsx for conditional styling

**Code Quality**
- TypeScript strict mode enabled
- Path aliases configured (@/, @shared/, @assets/)
- ESM module resolution with bundler strategy