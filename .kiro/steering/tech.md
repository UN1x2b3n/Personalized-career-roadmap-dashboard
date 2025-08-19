# Technology Stack

## Core Technologies

- **React 18** with TypeScript - Modern React with hooks and functional components
- **Vite** - Fast build tool and development server
- **Tailwind CSS v4** - Utility-first CSS framework with custom theming
- **shadcn/ui** - Component library built on Radix UI primitives
- **Lucide React** - Icon library
- **Sonner** - Toast notification system

## Build System & Development

### Prerequisites
- Node.js 18+
- npm or yarn

### Common Commands

```bash
# Development
npm run dev          # Start development server on http://localhost:5173

# Production
npm run build        # Build for production (outputs to dist/)
npm run preview      # Preview production build locally

# Dependencies
npm install          # Install all dependencies
```

### Project Configuration

- **TypeScript**: Strict mode enabled, ESNext target, React JSX transform
- **Vite**: React plugin with Tailwind CSS integration, path alias `@` for src/
- **Tailwind**: Custom theming with CSS variables, dark mode support
- **PostCSS**: Autoprefixer for vendor prefixes

## Architecture Patterns

- **Context Pattern**: Global state management via React Context (ProgressContext)
- **Component Composition**: Reusable UI components from shadcn/ui
- **Custom Hooks**: State management and side effects
- **Local Storage**: Client-side persistence for progress data
- **CSS Variables**: Theme system with light/dark mode support

## Styling Approach

- Tailwind utility classes for styling
- CSS custom properties for theming
- Component-scoped styles when needed
- Responsive design with mobile-first approach