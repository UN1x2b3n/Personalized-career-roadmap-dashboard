# Development Guidelines

## Code Quality Standards

### TypeScript Best Practices
- Use strict TypeScript configuration
- Define proper interfaces for all data structures
- Avoid `any` type - use proper typing
- Use union types and optional properties appropriately
- Export types alongside components when needed

### React Component Guidelines
- Use functional components with hooks
- Implement proper error boundaries for production
- Use React.memo() for performance optimization when needed
- Keep components focused and single-responsibility
- Use custom hooks for reusable logic

### State Management Rules
- Use React Context for global state (ProgressContext)
- Keep local state close to where it's used
- Use useReducer for complex state logic
- Implement proper loading and error states
- Persist important data to localStorage

## Performance Considerations

### Optimization Strategies
- Lazy load components when appropriate
- Use React.memo for expensive re-renders
- Implement proper key props for lists
- Optimize images and assets
- Use Vite's code splitting features

### Bundle Size Management
- Import only needed parts from libraries
- Use tree-shaking friendly imports
- Monitor bundle size with build analysis
- Lazy load non-critical components

## Testing Approach

### Component Testing
- Test user interactions and state changes
- Mock external dependencies
- Test accessibility features
- Verify proper error handling

### Integration Testing
- Test Context providers and consumers
- Verify localStorage persistence
- Test component interactions
- Validate form submissions and data flow

## Accessibility Standards

### WCAG Compliance
- Use semantic HTML elements
- Implement proper ARIA labels
- Ensure keyboard navigation works
- Maintain proper color contrast ratios
- Test with screen readers

### Interactive Elements
- All buttons must be keyboard accessible
- Form inputs need proper labels
- Focus management for modals and overlays
- Skip links for navigation