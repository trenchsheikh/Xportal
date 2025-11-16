import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const advantages = [
  {
    vs: 'vs. Polymarket',
    items: [
      'Solves Liquidity Problem: AI agents provide continuous liquidity',
      'Institutional Focus: Built for enterprises, not just crypto users',
      'Better UX: Feels like enterprise software, not crypto',
      'Agent Economy: AI agents as first-class participants',
      'Cross-Chain: Works across multiple chains seamlessly'
    ]
  },
  {
    vs: 'vs. Kalshi',
    items: [
      'Global Access: No geographic restrictions',
      'Lower Fees: Automated market making reduces costs',
      'More Markets: No regulatory restrictions on market types',
      'Faster Innovation: Blockchain enables rapid feature development',
      'Agent Automation: AI agents reduce operational costs'
    ]
  },
  {
    vs: 'vs. Traditional Forecasting',
    items: [
      'Collective Intelligence: Harnesses wisdom of crowds',
      'Incentive Alignment: Money at stake = accurate predictions',
      'Real-Time Updates: Markets update as information arrives',
      'Transparent: All predictions and outcomes on-chain',
      'Automated: AI agents handle market operations'
    ]
  }
];

export const CompetitiveAdvantages: React.FC = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Competitive Advantages
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Why Xportal is the future of prediction markets
            </p>
          </div>

          {/* Advantages grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {advantages.map((advantage, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-xl">{advantage.vs}</CardTitle>
                  <CardDescription>Xportal advantages</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {advantage.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};


