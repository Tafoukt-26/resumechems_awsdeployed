# Interactive Portfolio Website

A modern, interactive portfolio website that transforms professional project showcase into an engaging 2D platformer-style experience, offering a unique and immersive way to explore professional achievements.

## Features

- **Interactive Game Navigation**: Unique 2D platformer-style experience for exploring projects
- **Responsive Design**: Optimized for mobile, tablet, and desktop devices
- **Dark/Light Mode**: Theme toggle with system preference detection
- **Project Showcases**: Detailed pages for each professional project
- **Skills Display**: Comprehensive technical skills and language proficiency sections
- **CV Download**: Multilingual resume downloads (English/French)
- **Modern UI**: Smooth animations and hover effects

## Technologies Used

- **Frontend**: React.js, TypeScript, Styled Components
- **Backend**: Express.js, Node.js
- **Database**: PostgreSQL (Neon Database)
- **ORM**: Drizzle ORM
- **Routing**: React Router DOM
- **Styling**: Tailwind CSS, CSS Variables
- **Animations**: Framer Motion
- **Build Tool**: Vite

## Project Showcase

This portfolio features the following projects:

1. **Discord Bot** - Multi-functional Discord bot with AI capabilities
2. **Zone AI** - AI-powered zone management system
3. **CycleCompass AI** - Intelligent period tracking application
4. **MediTrack** - Healthcare Analytics Platform
5. **Multi-Agent Chatbot** - University research project with modular AI architecture
6. **CV Tailor Pro** - AI-powered job application document optimizer

## Installation & Setup

### Prerequisites

- Node.js 18+ 
- npm or yarn
- PostgreSQL database (or Replit account)

### Steps

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/portfolio-website.git
   cd portfolio-website
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   - Copy `.env.example` to `.env`
   - Fill in your actual database credentials and secrets
   ```bash
   cp .env.example .env
   ```

4. **Set up the database:**
   ```bash
   npm run db:push
   ```

5. **Run the application:**
   ```bash
   npm run dev
   ```

6. **Open in browser:**
   ```
   http://localhost:5000
   ```

## Environment Variables

This project requires the following environment variables. See `.env.example` for the complete list:

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `SESSION_SECRET` | Secret key for session management |
| `PGHOST` | PostgreSQL host |
| `PGPORT` | PostgreSQL port (default: 5432) |
| `PGUSER` | PostgreSQL username |
| `PGPASSWORD` | PostgreSQL password |
| `PGDATABASE` | PostgreSQL database name |

## Project Structure

```
├── client/               # Frontend React application
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── contexts/     # React contexts (Theme, etc.)
│   │   ├── hooks/        # Custom React hooks
│   │   ├── pages/        # Page components
│   │   └── styles/       # Global styles
│   └── public/           # Static assets
├── server/               # Express.js backend
│   ├── routes.ts         # API routes
│   ├── storage.ts        # Database storage interface
│   └── db.ts             # Database connection
├── shared/               # Shared types and schemas
│   └── schema.ts         # Drizzle ORM schemas
└── README.md
```

## Live Demo

[Portfolio Website](https://resume-chems.replit.app/)

## Author

**CHEMS-EDDOHA ENNAJARI**

- Portfolio: [resume-chems.replit.app](https://resume-chems.replit.app/)
- LinkedIn: [Add your LinkedIn]
- GitHub: [Add your GitHub]

## License

MIT License - feel free to use this project as inspiration for your own portfolio!

---

*Built with React, TypeScript, and Express.js on Replit*
