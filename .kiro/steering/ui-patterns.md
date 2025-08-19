# UI/UX Patterns & Design System

## Design Principles

### Visual Hierarchy
- Use consistent spacing scale (4px, 8px, 16px, 24px, 32px)
- Implement proper typography scale (text-sm, text-base, text-lg, text-xl, text-2xl, text-3xl)
- Maintain consistent color usage across components
- Use shadows and borders sparingly for depth

### Component Consistency
- All interactive elements should have hover and focus states
- Use consistent border radius (--radius variable)
- Implement loading states for async operations
- Show success/error feedback for user actions

## shadcn/ui Component Usage

### Core Components
- **Card**: Primary container for content sections
- **Button**: Use variants (default, outline, ghost, destructive)
- **Badge**: For status indicators and tags
- **Progress**: For completion tracking
- **Tabs**: For content organization
- **Input/Label**: Always pair inputs with labels

### Interactive Patterns
- **Toast notifications**: Use Sonner for feedback
- **Modals**: Implement proper focus management
- **Forms**: Validate on submit, show inline errors
- **Loading states**: Use skeleton loaders or spinners

## Responsive Design

### Breakpoint Strategy
- Mobile-first approach with Tailwind breakpoints
- Grid layouts: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`
- Flexible spacing: `gap-4 md:gap-6 lg:gap-8`
- Typography scaling: `text-base md:text-lg lg:text-xl`

### Mobile Considerations
- Touch-friendly button sizes (min 44px)
- Readable text sizes (minimum 16px)
- Adequate spacing between interactive elements
- Horizontal scrolling for wide content

## Animation & Transitions

### Micro-interactions
- Hover effects on interactive elements
- Smooth transitions for state changes
- Loading animations for async operations
- Success celebrations for achievements

### Performance Guidelines
- Use CSS transforms over position changes
- Prefer opacity and transform for animations
- Keep animations under 300ms for responsiveness
- Use `transition-all duration-300` for smooth effects

## Color System

### Theme Variables
- Use CSS custom properties for theming
- Support both light and dark modes
- Maintain WCAG AA contrast ratios
- Use semantic color names (primary, secondary, destructive)

### Status Colors
- Success: Green variants for completed states
- Warning: Yellow/Orange for attention needed
- Error: Red variants for failures
- Info: Blue variants for informational content