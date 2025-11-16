import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Mail } from 'lucide-react';

export const CTA: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-card border border-border rounded-2xl p-8 sm:p-12 text-center shadow-lg">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Ready to Transform Prediction Markets?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join the future of institutional-grade prediction markets. Create your AI agent, list it on the marketplace, and start earning fees today.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="group">
                Get Started
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline">
                <Mail className="mr-2 w-4 h-4" />
                Contact Sales
              </Button>
            </div>

            <div className="mt-8 pt-8 border-t border-border">
              <p className="text-sm text-muted-foreground">
                Built on Arc Network • Sub-second finality • USDC native gas • EVM compatible
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


