# LiveReact Studio

## Overview

LiveReact Studio is a browser-based IDE for live React development and preview with AI-powered code assistance. It provides a Monaco Editor-powered code editing experience with real-time preview capabilities, file management, integrated console, and an AI Agent that proposes code changes in three different philosophical approaches. The application allows users to write React code, see live previews, get AI assistance, and export projects as downloadable ZIP files.

## Recent Changes (November 7, 2025)

**Multi-Theme System**
- Implemented dynamic theme switcher with 5 distinct visual themes:
  - **Cyberpunk Neon** (Zap icon): Vibrant purple, magenta, and yellow on pure black
  - **Ocean Deep** (Waves icon): Calming blues and cyans with aqua accents
  - **Sunset Glow** (Sunset icon): Warm oranges, corals, and pink gradients
  - **Matrix Terminal** (Terminal icon): Classic green phosphor on pure black
  - **Monochrome Focus** (Circle icon): Pure grayscale for distraction-free coding
- Theme switcher dropdown in toolbar with lucide-react icons
- Instant theme switching with complete CSS variable updates
- Theme selection persists to localStorage (key: 'livereact-theme')
- Theme auto-applies on app startup
- Each theme defines complete color palette for all UI elements

**AI Live Chat Agent System**
- Integrated three AI providers (Anthropic Claude, OpenAI GPT, Google Gemini) via Replit AI Integrations
- AI Agent proposes changes in three distinct "directions" representing different coding philosophies:
  - Direction A (Performance & Purity): Clean, performant, best-practice solutions
  - Direction B (Robustness & Readability): Maintainable, well-documented, error-handled code
  - Direction C (Simplicity & Speed-to-Market): Quick, minimal, MVP-focused implementations
- Users select preferred direction before AI applies file modifications
- Chat panel with message history, backdrop overlay, and theme-adaptive styling

## User Preferences

Preferred communication style: Simple, everyday language.
Design preference: Multiple theme options available - default is Cyberpunk Neon with dark background and neon purple, yellow, and magenta accents.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for the UI layer
- Vite as the build tool and development server
- Wouter for client-side routing (lightweight alternative to React Router)

**UI Component System**
- shadcn/ui component library built on Radix UI primitives
- Tailwind CSS for styling with custom design tokens
- Multi-theme system with 5 distinct visual themes (Cyberpunk Neon, Ocean Deep, Sunset Glow, Matrix Terminal, Monochrome Focus)
- Custom color system using HSL with CSS variables for dynamic theme switching
- Theme definitions in `client/src/lib/themes.ts` with complete color palettes
- ThemeSwitcher component in toolbar with dropdown UI and lucide-react icons
- Theme icons: Zap, Waves, Sunset, Terminal, Circle (no emojis per design guidelines)

**State Management**
- Zustand for global IDE state (file system, active files, console logs, current theme, AI chat)
- Theme state includes currentTheme object and setTheme action
- Chat state includes messages, active proposal with three directions, agent thinking status
- React Query (@tanstack/react-query) for server state management and AI API calls
- LocalStorage for project and theme persistence (key: 'livereact-theme')

**Code Editor Integration**
- Monaco Editor (@monaco-editor/react) for code editing
- Babel Standalone for client-side JSX/React compilation
- Real-time code compilation and preview rendering in iframe
- File type detection for syntax highlighting (JavaScript, TypeScript, CSS, JSON, HTML)

**Layout System**
- react-resizable-panels for draggable panel resizing
- Three-panel layout: File Explorer | Code Editor | Preview Pane
- Collapsible console panel at bottom
- AI Chat panel slides in from right as modal overlay with backdrop (z-index: 50)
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
- `/api/agent` endpoint for AI code assistance (POST with message, projectType, files)
- Request logging middleware with response capture
- JSON and URL-encoded body parsing
- Raw body capture for verification purposes

**AI Integration**
- Three AI providers: Anthropic Claude (claude-sonnet-4-5), OpenAI GPT (gpt-5), Google Gemini (gemini-2.5-flash)
- Lazy-loaded clients to handle missing environment variables gracefully
- Uses Replit AI Integrations (charges billed to user credits, no API keys required)
- System prompt generates three "direction" proposals per user request
- Each direction provides description, reasoning, and file changes (Record<path, newContent>)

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