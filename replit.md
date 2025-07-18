# Interactive Portfolio Website

## Overview
An innovative interactive portfolio website that transforms professional project showcase into an engaging 2D platformer-style experience, offering a unique and immersive way to explore professional achievements.

## Tech Stack
- React.js frontend with TypeScript
- Styled Components for styling
- React Router for navigation
- Express.js backend
- Responsive game-inspired design
- Interactive navigation system
- Comprehensive skills showcase
- Playfair Display and Nunito Sans typography

## Project Architecture

### Frontend Structure
- `client/src/App.tsx` - Main application component with routing
- `client/src/components/Header.tsx` - Navigation header with dropdown functionality
- `client/src/pages/` - Individual page components
  - `Home.tsx` - Landing page
  - `GameWorld.tsx` - Interactive game-style experience
  - `Project1.tsx` - Discord Bot project showcase
  - `Project2.tsx` - Zone AI project showcase
  - `Project3.tsx` - CycleCompass AI project showcase
  - `AboutMe.tsx` - Personal information and skills

### Key Features
- **Dropdown Navigation**: Projects are organized under a single "Projects" dropdown menu
- **Responsive Design**: Mobile-friendly with adaptive navigation
- **Interactive Elements**: Game-inspired design with hover effects and animations
- **Skills Showcase**: Technical skills, languages, and hobby sections
- **Professional Information**: Contact details and education background

## Recent Changes

### January 18, 2025
- **Added CycleCompass AI project**: Created comprehensive project showcase for AI-powered period tracking application
  - Built detailed Project3.tsx component with technology stack, features, and code examples
  - Added AI prediction engine and pattern recognition code snippets
  - Included development progress tracking with completed/in-progress sections
  - Added project metrics and technical innovations showcase
  - Updated navigation dropdown to include "CycleCompass AI" option
  - Added routing support for /project3 path
- **Updated graduation date**: Changed "Expected May 2024" to "Expected May 2025" in AboutMe.tsx
- **Implemented dropdown navigation**: Replaced individual project buttons with a unified "Projects" dropdown
  - Added dropdown functionality for desktop navigation
  - Implemented mobile-friendly collapsible dropdown
  - Added proper keyboard accessibility (aria-expanded)
  - Included click-outside-to-close functionality
  - Added smooth animations and transitions
  - Active state highlighting when on project pages

### Navigation Structure
```
Header Navigation:
├── Home
├── Play Game
├── Projects (Dropdown)
│   ├── Discord Bot
│   ├── Zone AI
│   └── CycleCompass AI
└── About Me
```

## User Preferences
- Portfolio should be easily expandable for additional projects
- Navigation should be clean and organized
- Professional appearance with interactive elements
- Mobile responsiveness is important

## Development Guidelines
- Follow React best practices with TypeScript
- Use Styled Components for consistent styling
- Maintain responsive design principles
- Keep code modular and reusable
- Document architectural changes