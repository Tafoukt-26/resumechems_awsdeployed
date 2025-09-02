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
  - `Project4.tsx` - MediTrack Healthcare Analytics Platform
  - `AboutMe.tsx` - Personal information and skills

### Key Features
- **Dropdown Navigation**: Projects are organized under a single "Projects" dropdown menu
- **Responsive Design**: Mobile-friendly with adaptive navigation
- **Interactive Elements**: Game-inspired design with hover effects and animations
- **Skills Showcase**: Technical skills, languages, and hobby sections
- **Professional Information**: Contact details and education background

## Recent Changes

### January 22, 2025
- **Updated CV Documents**: Replaced both English and French CV files with latest A25 versions
  - Updated graduation date to August 2025 (from May 2025)
  - Added Multi-Agent Chatbot Research Project experience (May 2025 - Present)
  - Enhanced technical skills section with latest technologies: TypeScript, Next.js, Model Context Protocol (MCP)
  - Updated project descriptions and work timeline
  - CV download links now serve current resume versions automatically
- **Added CV Tailor Pro project**: Created comprehensive project showcase for AI-powered job application document optimizer
  - Built detailed Project6.tsx component featuring intelligent document processing and AI detection avoidance
  - Highlighted advanced humanization algorithms, multi-format support, and professional PDF generation
  - Included Anthropic Claude API integration for intelligent content optimization
  - Added comprehensive technology stack with 21 technologies including AI content generation, document processing, and human-like text generation
  - Updated navigation dropdown to include "CV Tailor Pro" option
  - Added routing support for /project6 path
  - Emphasized multi-step processing workflow and real-time status visualization

### January 20, 2025
- **Added Multi-Agent Chatbot (University Research Project)**: Created comprehensive project showcase for modular AI-powered academic assistant
  - Built detailed Project5.tsx component with pluggable architecture features
  - Highlighted universal integration, configurable knowledge sources, and customizable response formats
  - Included core architecture overview with ChatOrchestrator system and code examples
  - Added development progress tracking with completed, in-progress, and planned features
  - Updated navigation dropdown to include "Multi-Agent Chatbot" option
  - Added routing support for /project5 path
  - Emphasized framework-agnostic design and drop-in compatibility features
  - **Enhanced MCP Integration**: Added comprehensive Model Context Protocol (MCP) description explaining its role as universal translator for AI systems and external tools
  - **Expanded Technology Stack**: Added 9 new technology keywords including MCP, AI Framework, Conversational AI, Natural Language Processing, Context Management, REST APIs, Responsive Design, and Real-time Communication
  - **Added Live Demo Button**: Implemented "View Live Demo" button linking to deployed Multi-Agent Chatbot at https://better-studium.replit.app/
  - **Enhanced Button Styling**: Updated StatusBadge and added responsive button container with consistent purple theme and hover effects
  - **Added Discord Bot Button**: Implemented "Join the Discord Bot" button in Project1.tsx header section linking to Discord server (https://discord.gg/63pdCQtnW6)
  - **Consistent Button Design**: Applied Discord blue gradient theme (#5865F2) with hover animations matching other project demo buttons
- **Added Beautiful Header Background Pattern**: Implemented elegant Uiverse.io radial gradient pattern
  - Created sophisticated background decoration with purple theme colors
  - Positioned horizontally behind page titles and headers (not in About Me or Game pages)
  - Applied to Home page hero section and all project page headers
  - Responsive design adapts pattern size and opacity for mobile devices
  - Pattern sits behind text without interfering with readability
- **Upgraded Theme Toggle to Purple Design**: Replaced simple toggle with sleek animated switch
  - Applied purple color scheme (#8B5CF6) as requested
  - Added smooth sliding animations and sun/moon icons
  - Maintained full accessibility and functionality
  - Enhanced visual appeal with modern UI design
- **Enhanced Dark Mode Implementation**: Comprehensive dark mode support across all components
  - Created ThemeContext for managing light/dark mode states with system preference detection
  - Added simplified theme toggle button in header (both desktop and mobile)
  - Updated all styled-components to use theme-aware CSS variables
  - Fixed code snippet headers that were unreadable (white on white) in dark mode
  - Enhanced image handling with automatic dark mode filtering
  - Added proper CSS variables for Tailwind dark mode support
  - Improved code block styling with dark mode syntax highlighting
  - Added smooth transitions between light and dark modes

### January 18, 2025
- **Added MediTrack Healthcare Analytics Platform**: Created comprehensive project showcase for healthcare data management and analytics
  - Built detailed Project4.tsx component with technology stack and core features
  - Highlighted Firebase authentication, real-time analytics, and multilingual support
  - Included metrics for 9+ diseases tracked, enterprise security, and real-time synchronization
  - Added core capabilities section with dashboard, data management, reporting, and security features
  - Updated navigation dropdown to include "MediTrack" option
  - Added routing support for /project4 path
  - Changed status to "Work in Progress" and added "Most Impactful Next Steps" section
  - Included future features: Geographic Mapping, Alert System, Role-based Access, Mobile Improvements, and Advanced PDF Reports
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
│   ├── CycleCompass AI
│   ├── MediTrack
│   ├── Multi-Agent Chatbot
│   └── CV Tailor Pro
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