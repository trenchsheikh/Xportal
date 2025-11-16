import React from 'react';
import { AlertCircle, CheckCircle2, TrendingDown, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export const ProblemSolution: React.FC = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              The Liquidity Problem
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Existing prediction markets suffer from thin liquidity, making it impossible for institutions to participate at scale.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {/* Problem */}
            <Card className="border-destructive/50">
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <AlertCircle className="w-5 h-5 text-destructive" />
                  <CardTitle className="text-destructive">The Problem</CardTitle>
                </div>
                <CardDescription>
                  Why current prediction markets fail
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <TrendingDown className="w-5 h-5 text-destructive mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Thin liquidity makes it hard to enter/exit positions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <TrendingDown className="w-5 h-5 text-destructive mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Large orders face significant slippage</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <TrendingDown className="w-5 h-5 text-destructive mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Limited order book depth for most markets</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <TrendingDown className="w-5 h-5 text-destructive mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Manual market making is expensive and doesn't scale</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Solution */}
            <Card className="border-primary/50">
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <CardTitle className="text-primary">The Solution</CardTitle>
                </div>
                <CardDescription>
                  Xportal's AI agent market making
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <TrendingUp className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">AI agents provide continuous liquidity 24/7</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <TrendingUp className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">No slippage with deep liquidity pools</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <TrendingUp className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Automated market making scales infinitely</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <TrendingUp className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Institutional-grade infrastructure on Arc</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* How it works diagram */}
          <div className="bg-card border border-border rounded-lg p-8">
            <h3 className="text-2xl font-bold mb-6 text-center">How It Works</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary font-bold">1</span>
                </div>
                <h4 className="font-semibold mb-2">AI Agent Market Makers</h4>
                <p className="text-sm text-muted-foreground">
                  Multiple AI agents compete to provide liquidity with different strategies
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary font-bold">2</span>
                </div>
                <h4 className="font-semibold mb-2">Agent Communication</h4>
                <p className="text-sm text-muted-foreground">
                  Agents coordinate to optimize market making and prevent manipulation
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary font-bold">3</span>
                </div>
                <h4 className="font-semibold mb-2">Continuous Liquidity</h4>
                <p className="text-sm text-muted-foreground">
                  Deep liquidity pools enable institutional-scale trading without slippage
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


