# 🧠 Liba Sherin's Personalized Career Roadmap

An interactive career tracking dashboard for transitioning from BCA graduate to job-ready AI/ML + Fullstack Developer.

## Features

- 📊 **Interactive Progress Dashboard** - Track daily goals, study streaks, and achievements
- 🎯 **Project Completion Tracking** - Mark projects as completed with celebration feedback
- 🔧 **Interactive Skills Grid** - Master skills to unlock powerful integrations
- 📈 **Monthly Roadmap** - Visualize the 12-month learning journey
- 💼 **Career Pathways** - Explore different career opportunities
- 💾 **Progress Persistence** - All progress saved in browser localStorage

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Quick Setup

1. Clone or download this project
2. Run the automated setup script:
```bash
node scripts/dev-setup.js
```

### Manual Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open [http://localhost:5173](http://localhost:5173) in your browser

### Building for Production

```bash
npm run build
```

The build files will be in the `dist/` folder, ready for deployment.

## Deployment Options

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repo to [Vercel](https://vercel.com)
3. Deploy with zero configuration

### Netlify
1. Build the project: `npm run build`
2. Drag and drop the `dist` folder to [Netlify Drop](https://app.netlify.com/drop)

### GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json scripts:
   ```json
   "deploy": "gh-pages -d dist"
   ```
3. Run: `npm run deploy`

## Technology Stack

- **React 18** with TypeScript - Modern React with hooks and functional components
- **Tailwind CSS v4** for styling - Utility-first CSS with custom theming
- **shadcn/ui** component library - Accessible components built on Radix UI
- **Lucide React** for icons - Beautiful, customizable SVG icons
- **Sonner** for toast notifications - Elegant toast notifications
- **Vite** for build tooling - Fast development server and optimized builds

## Project Structure

```
src/
├── components/
│   ├── ui/                 # shadcn/ui components
│   ├── ProgressContext.tsx # Global state management
│   ├── ProgressDashboard.tsx
│   ├── InteractiveSkillsGrid.tsx
│   ├── InteractiveProjectsShowcase.tsx
│   ├── MonthlyRoadmap.tsx
│   ├── CareerPathways.tsx
│   └── PhaseCard.tsx
├── styles/
│   └── globals.css         # Tailwind config and global styles
└── App.tsx                 # Main application component
```

## Customization

- Update personal information in `App.tsx`
- Modify skills and projects in the respective components
- Adjust color scheme in `styles/globals.css`
- Add new achievement types in `ProgressContext.tsx`

## License

This project is open source and available under the MIT License.
#
# Development Guidelines

### Code Quality
- TypeScript strict mode enabled
- ESLint and Prettier configured
- Component-driven architecture
- Accessibility-first design

### Testing
- Unit tests with Jest and React Testing Library
- Component integration tests
- Manual testing checklist included

### Performance
- Code splitting with React.lazy()
- Optimized bundle size
- Responsive design patterns
- Efficient state management

## Contributing

1. Follow the established code patterns
2. Write tests for new features
3. Ensure accessibility compliance
4. Test on multiple devices and browsers
5. Update documentation as needed

## Steering Rules

This project uses Kiro AI steering rules located in `.kiro/steering/`:
- `product.md` - Product overview and goals
- `tech.md` - Technology stack and build commands
- `structure.md` - Project organization
- `development.md` - Code quality standards
- `ui-patterns.md` - Design system guidelines
- `workflows.md` - Development processes

## Architecture

### State Management
- React Context for global state (ProgressContext)
- localStorage for data persistence
- Custom hooks for reusable logic

### Component Structure
- Functional components with TypeScript
- shadcn/ui for consistent design
- Error boundaries for production stability
- Loading states and error handling

### Styling Approach
- Tailwind CSS utility classes
- CSS custom properties for theming
- Responsive design with mobile-first approach
- Dark mode support built-in