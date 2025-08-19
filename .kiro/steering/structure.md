# Project Structure

## Root Level Organization

```
├── src/                    # Main source code (alternative entry point)
├── components/             # React components (primary location)
├── styles/                 # Global CSS and styling
├── guidelines/             # Project documentation and guidelines
├── .kiro/                  # Kiro AI assistant configuration
├── .vscode/                # VS Code workspace settings
└── node_modules/           # Dependencies
```

## Component Architecture

### Primary Components Location: `/components/`

```
components/
├── ui/                     # shadcn/ui base components (Button, Card, etc.)
├── figma/                  # Figma-exported components
├── ProgressContext.tsx     # Global state management
├── ProgressDashboard.tsx   # Main dashboard view
├── InteractiveSkillsGrid.tsx
├── InteractiveProjectsShowcase.tsx
├── MonthlyRoadmap.tsx
├── CareerPathways.tsx
└── PhaseCard.tsx
```

### Alternative Source Location: `/src/`

- Contains minimal setup files
- `src/App.tsx` - Basic app shell
- `src/main.tsx` - React root mounting
- `src/lib/` - Utility functions and helpers
- `src/styles/` - Additional styling

## Key Files

- **App.tsx** (root level) - Main application component with full feature set
- **src/App.tsx** - Minimal version for basic setup
- **styles/globals.css** - Tailwind configuration and CSS variables
- **components/ProgressContext.tsx** - Global state management
- **package.json** - Dependencies and scripts

## Naming Conventions

- **Components**: PascalCase (e.g., `InteractiveSkillsGrid.tsx`)
- **Files**: kebab-case for configs, PascalCase for components
- **Folders**: lowercase with hyphens where needed
- **CSS Classes**: Tailwind utilities, custom properties with kebab-case

## Import Patterns

- Use relative imports for local components
- Absolute imports with `@/` alias for src/ directory
- Group imports: React, third-party, local components, types

## State Management

- React Context for global state (ProgressContext)
- Local component state with useState/useReducer
- localStorage for data persistence
- No external state management libraries