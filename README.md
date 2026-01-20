# LogiTrack Global - Command Center

A comprehensive **Global Logistics Command Center** SaaS platform for enterprise fleet management, featuring real-time GPS tracking, driver behavior analytics, and AI-driven route optimization.

## Overview

LogiTrack Global is a multi-tenant logistics platform designed to manage thousands of vehicles across multiple clients. The platform provides real-time visibility into fleet operations with enterprise-grade reliability and security.

### Key Features

- **Real-Time Fleet Tracking** - Live GPS monitoring of 12,000+ vehicles with sub-50ms latency
- **Driver Behavior Analytics** - Safety scoring, harsh braking detection, and speeding incident tracking
- **AI-Driven Route Optimization** - Machine learning powered routing with 35% time savings
- **Multi-Tenant Architecture** - Secure data isolation between logistics clients
- **Automated Billing** - Route-based pricing with subscription management
- **System Health Monitoring** - CI/CD deployment status and disaster recovery indicators

## Tech Stack

### Frontend
- **React 18** - Component-based UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Next-generation frontend tooling
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Accessible component library
- **Framer Motion** - Animation library
- **Recharts** - Composable charting library

### Backend Architecture (Simulated)
- Laravel API
- PostgreSQL Database
- AWS ECS (Container Orchestration)
- Redis Cache

## Getting Started

### Prerequisites

- Node.js 18+ & npm - [Install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

### Installation

```sh
# Clone the repository
git clone <YOUR_GIT_URL>

# Navigate to project directory
cd logitrack-global

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```sh
# Create production build
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── dashboard/       # Dashboard widgets and panels
│   │   ├── FleetMap.tsx
│   │   ├── LiveTrackingPanel.tsx
│   │   ├── DriverBehaviorChart.tsx
│   │   ├── RouteOptimization.tsx
│   │   ├── BillingModule.tsx
│   │   ├── SystemHealthPanel.tsx
│   │   ├── FleetTable.tsx
│   │   └── MetricCard.tsx
│   ├── layout/          # Layout components
│   │   ├── DashboardHeader.tsx
│   │   └── DashboardSidebar.tsx
│   └── ui/              # Reusable UI components
├── pages/               # Page components
├── hooks/               # Custom React hooks
├── lib/                 # Utility functions
└── assets/              # Static assets
```

## Features in Detail

### Fleet Map
Interactive canvas-based map displaying real-time vehicle positions with:
- Active/Idle/Alert status indicators
- Optimized vs legacy route comparison
- Live vehicle count and alert monitoring

### Driver Behavior Analytics
Real-time driver safety monitoring including:
- Harsh braking event tracking
- Speeding incident detection
- Overall fleet safety score (A+ grade system)

### Route Optimization
AI-powered route suggestions showing:
- Time and fuel savings metrics
- Customer retention improvements
- SLA compliance tracking

### Billing Module
Automated subscription and invoicing with:
- Route-based pricing model
- Monthly revenue tracking
- Active subscription management

## Deployment

The application can be deployed to any static hosting platform:

- **Vercel** - `vercel deploy`
- **Netlify** - `netlify deploy`
- **AWS S3 + CloudFront**
- **Docker** - Build and deploy as container

## License

MIT License - See LICENSE file for details.
