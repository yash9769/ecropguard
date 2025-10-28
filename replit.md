# EcropGuard - Multilingual Crop Disease Detection System

## Overview

EcropGuard is an AI-powered web application designed to help small and medium-scale farmers in Maharashtra, India detect and manage crop diseases in blackgram and chickpea crops. The platform enables farmers to upload leaf images for instant AI-based disease diagnosis, receive localized treatment recommendations, and connect with agricultural experts. The application emphasizes accessibility through multilingual support (English, Hindi, Marathi) and a mobile-first design optimized for rural farming conditions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React with TypeScript as the primary frontend framework
- Vite as the build tool and development server with hot module replacement
- Client-side routing using Wouter (lightweight alternative to React Router)

**UI Component System**
- shadcn/ui component library built on Radix UI primitives
- Tailwind CSS for styling with custom design tokens optimized for agricultural use
- Custom theme system supporting light/dark modes with CSS variables
- Mobile-first responsive design with large touch targets (minimum 56x56px) for outdoor/gloved use
- Custom typography scale with Inter font family and Noto Sans Devanagari for multilingual support

**State Management**
- TanStack Query (React Query) for server state management and API caching
- React Context API for theme and language preferences
- Local component state using React hooks

**Design Principles**
- High contrast UI for outdoor visibility under bright sunlight
- Oversized interactive elements with generous spacing
- Visual-first communication with icons and images prioritized over text
- Multilingual by default with text expansion considerations for Hindi/Marathi

### Backend Architecture

**Server Framework**
- Express.js as the Node.js web server
- TypeScript for type safety across the stack
- Multer middleware for handling multipart/form-data image uploads (10MB limit)

**API Structure**
- RESTful endpoints for disease detection, expert queries, and chat
- `/api/detect-disease` - POST endpoint accepting image files for AI analysis
- `/api/expert-connect` - POST endpoint for farmer-to-expert connection requests
- `/api/chat` - POST endpoint for conversational AI assistant

**Image Processing**
- Base64 encoding for image transmission to AI services
- MIME type validation to ensure only image files are processed
- In-memory storage using Multer for temporary file handling

**Data Storage Strategy**
- In-memory storage implementation (MemStorage class) as default
- Abstracted IStorage interface allowing future database integration
- Data models for disease detections, expert queries, and chat messages
- Pre-populated disease information database with symptoms, prevention, and treatments

### AI & Machine Learning Integration

**Google Gemini AI Integration**
- Primary AI service for disease detection and analysis
- Vision API for analyzing leaf images
- Structured prompt engineering for consistent JSON responses
- Confidence scoring and severity assessment (mild/moderate/severe)
- Support for both image analysis and conversational chat assistance

**Disease Detection Flow**
1. User uploads leaf image via web interface
2. Image converted to base64 and sent to Gemini Vision API
3. AI analyzes image against known disease patterns for blackgram and chickpea
4. Returns structured response with disease name, confidence score, and severity
5. System enriches response with treatment recommendations from local database

**Supported Disease Categories**
- Fusarium Wilt (both crops)
- Yellow Mosaic Virus (blackgram)
- Powdery Mildew (blackgram)
- Ascochyta Blight (chickpea)
- Collar Rot (chickpea)

### Database Schema

**Drizzle ORM Configuration**
- PostgreSQL as the target database dialect
- Schema-first approach with TypeScript types
- Zod validation schemas derived from Drizzle tables

**Core Tables**
- `disease_detections` - Stores analysis results with image paths, disease names, confidence scores, severity levels, and optional user feedback
- `expert_queries` - Manages farmer requests for expert consultation with contact details, location, crop type, and issue description
- `chat_messages` - Tracks conversational history with session IDs, roles, content, and language preferences

**Data Validation**
- Zod schemas for runtime type checking on all database insertions
- Insert schemas automatically generated from Drizzle table definitions

### Internationalization (i18n)

**Language Support**
- Three languages: English (en), Hindi (hi), Marathi (mr)
- Context-based language provider wrapping entire application
- Translation dictionary structure with dot-notation keys
- Language selection persisted in component state (can be extended to localStorage)

**Translation Coverage**
- UI labels and navigation elements
- Disease information and remedies
- Error messages and feedback prompts
- All user-facing text content

### Content Management

**Static Assets**
- Generated agricultural imagery stored in `attached_assets/generated_images/`
- Images for hero sections, features, healthy vs. infected leaf comparisons
- Optimized for web delivery with descriptive filenames

**Disease Information Database**
- Hardcoded disease catalog with comprehensive treatment guides
- Structured data including symptoms, prevention measures, and multi-approach treatments (chemical, organic, cultural)
- Crop-specific associations for targeted recommendations

## External Dependencies

### Third-Party Services

**Google Gemini AI**
- API key required via `GEMINI_API_KEY` environment variable
- Used for both vision analysis (disease detection) and conversational AI (chatbot)
- Handles image analysis with structured output formatting

### Database

**PostgreSQL (via Neon)**
- Serverless PostgreSQL provider (`@neondatabase/serverless`)
- Connection string required via `DATABASE_URL` environment variable
- WebSocket-based connection for serverless environments
- Database provisioning verified at build time through environment variable checks

**Drizzle ORM**
- Type-safe database access layer
- Migration support through `drizzle-kit`
- Schema synchronization via `db:push` command

### UI Component Libraries

**Radix UI Primitives**
- Comprehensive set of unstyled, accessible component primitives
- Includes: Dialog, Dropdown Menu, Popover, Toast, Tabs, Accordion, Select, and many others
- ARIA-compliant implementations for accessibility

**Styling & Utilities**
- Tailwind CSS for utility-first styling
- `class-variance-authority` for variant-based component APIs
- `clsx` and `tailwind-merge` for conditional class composition

### File Upload & Processing

**Multer**
- Multipart form data handling for image uploads
- Memory storage strategy (no disk writes)
- File type filtering to accept only images
- Configurable size limits (currently 10MB)

### Development & Build Tools

**Replit-Specific Plugins**
- `@replit/vite-plugin-runtime-error-modal` for enhanced error display
- `@replit/vite-plugin-cartographer` for code mapping
- `@replit/vite-plugin-dev-banner` for development indicators
- Conditionally loaded only in Replit development environment

### Session Management

**PostgreSQL Sessions**
- `connect-pg-simple` for storing Express sessions in PostgreSQL
- Enables persistent user sessions across server restarts
- Configured for production-grade session management

### Form Handling

**React Hook Form**
- `react-hook-form` for performant form state management
- `@hookform/resolvers` for Zod schema integration
- Validation rules enforced at form level before API submission