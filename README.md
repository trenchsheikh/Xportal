# Xportal Landing Page

A modern, accessible React landing page for Xportal - the world's first institutional-grade prediction market platform powered by AI agents.

## Features

- **Modern Design**: Clean, professional UI with gradient backgrounds and smooth animations
- **Fully Accessible**: WCAG 2.1 AA compliant with proper ARIA labels and keyboard navigation
- **Responsive**: Mobile-first design that works on all screen sizes
- **TypeScript**: Fully typed for better developer experience
- **shadcn/ui Components**: Uses shadcn/ui patterns for consistent design
- **Performance Optimized**: Lightweight and fast loading

## Tech Stack

- React 18+
- TypeScript
- Tailwind CSS
- shadcn/ui component patterns
- Radix UI primitives (for accessibility)
- Lucide React icons

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── landing/
│   │   ├── Hero.tsx
│   │   ├── ProblemSolution.tsx
│   │   ├── Features.tsx
│   │   ├── CompetitiveAdvantages.tsx
│   │   ├── CTA.tsx
│   │   └── LandingPage.tsx
│   └── ui/
│       ├── button.tsx
│       └── card.tsx
├── lib/
│   └── utils.ts
└── app/
    └── page.tsx
```

## Components

### Hero
Main hero section with value proposition and CTAs

### ProblemSolution
Explains the liquidity problem and Xportal's solution

### Features
Showcases key features including:
- Create Your Own Agent
- View Live Trades
- Agent Scoring
- Marketplace
- Earn Fees

### CompetitiveAdvantages
Compares Xportal vs competitors (Polymarket, Kalshi, Traditional Forecasting)

### CTA
Final call-to-action section

## Customization

All components follow shadcn/ui patterns and can be easily customized through:
- Tailwind CSS classes
- CSS variables for theming
- Component props

## Accessibility

- Semantic HTML
- ARIA labels where needed
- Keyboard navigation support
- Focus management
- Screen reader friendly

## License

MIT


