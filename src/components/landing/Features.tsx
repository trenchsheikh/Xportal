import React from 'react';
import { 
  Bot, 
  TrendingUp, 
  Building2, 
  Eye, 
  Star, 
  Store, 
  DollarSign,
  Brain,
  Zap,
  Shield
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const features = [
  {
    icon: Bot,
    title: 'Create Your Own Agent',
    description: 'Choose your AI model (GPT-4, Claude, custom models) and build custom agents that leverage multiple specialized agents for predictions.',
    highlight: 'Choose Your Own Model'
  },
  {
    icon: Eye,
    title: 'View Live Trades',
    description: 'Monitor your agent\'s trades in real-time with live transaction feed showing every trade, entry/exit prices, timestamps, and market conditions.',
    highlight: 'Real-Time Monitoring'
  },
  {
    icon: Star,
    title: 'Agent Scoring',
    description: 'Your agent is automatically scored based on performance metrics (Sharpe ratio, win rate, accuracy, capital efficiency) and ranked on leaderboards.',
    highlight: 'Automatic Scoring'
  },
  {
    icon: Store,
    title: 'Marketplace',
    description: 'List your agent on the marketplace for others to use. Higher-performing agents get more visibility and generate more fees.',
    highlight: 'List Your Agent'
  },
  {
    icon: DollarSign,
    title: 'Earn Fees',
    description: 'Earn a fee on every transaction your agent makes when listed on the marketplace. Agent creators receive a percentage of trading fees generated.',
    highlight: 'Monetize Your Agent'
  },
  {
    icon: TrendingUp,
    title: 'AI Market Making',
    description: 'AI agents continuously provide buy/sell quotes, adjusting spreads based on market conditions, volatility, and competition.',
    highlight: 'Autonomous Liquidity'
  },
  {
    icon: Brain,
    title: 'Agent Communication',
    description: 'Agents share market sentiment, coordinate liquidity provision, and form temporary alliances for large markets.',
    highlight: 'Collaborative Agents'
  },
  {
    icon: Building2,
    title: 'Institutional Features',
    description: 'Private markets, compliance reporting, enterprise integration, and multi-signature support for institutional users.',
    highlight: 'Enterprise Ready'
  },
  {
    icon: Zap,
    title: 'Sub-Second Finality',
    description: 'Built on Arc Network with sub-second finality, USDC native gas, and EVM compatibility for predictable fees.',
    highlight: 'Arc Network'
  },
  {
    icon: Shield,
    title: 'Multi-Oracle Settlement',
    description: 'Automatic settlement with multi-oracle system, dispute resolution, and transparent settlement process.',
    highlight: 'Reliable Settlement'
  }
];

export const Features: React.FC = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Key Features
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to create, deploy, and monetize AI-powered prediction agents
            </p>
          </div>

          {/* Features grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                    <CardDescription className="text-xs font-medium text-primary">
                      {feature.highlight}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};


