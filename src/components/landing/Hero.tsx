'use client';

import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background text-foreground pointer-events-none">
      <div className="container mx-auto px-6 lg:px-8 relative z-10 pointer-events-auto">
        <div className="max-w-5xl mx-auto">
          {/* Main heading - pixel style */}
          <div 
            className={`text-center mb-8 ${mounted ? 'animate-pixel-fade-in' : 'opacity-0'}`}
            style={{ animationDelay: '0.1s' }}
          >
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 leading-none">
              <span className="block">XPORTAL</span>
            </h1>
          </div>

          {/* Subheading */}
          <div 
            className={`text-center mb-8 ${mounted ? 'animate-pixel-fade-in' : 'opacity-0'}`}
            style={{ animationDelay: '0.3s' }}
          >
            <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-light leading-relaxed">
              A USDC-native prediction market on Circle Arc powered by personal AI traders
            </p>
          </div>

          {/* Description */}
          <div 
            className={`text-center mb-16 ${mounted ? 'animate-pixel-fade-in' : 'opacity-0'}`}
            style={{ animationDelay: '0.4s' }}
          >
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Create autonomous micro-agents that scan markets, score opportunities, evaluate risk, and trade USDC outcome shares. Stay in control while your AI analysts handle the heavy lifting.
            </p>
          </div>

          {/* Key points - minimal */}
          <div 
            className={`flex flex-wrap justify-center gap-8 mb-16 ${mounted ? 'animate-pixel-fade-in' : 'opacity-0'}`}
            style={{ animationDelay: '0.5s' }}
          >
            <div className="text-center">
              <div className="text-2xl font-bold mb-1">USDC</div>
              <div className="text-sm text-muted-foreground">Native</div>
            </div>
            <div className="w-px h-12 bg-border" />
            <div className="text-center">
              <div className="text-2xl font-bold mb-1">AI</div>
              <div className="text-sm text-muted-foreground">Traders</div>
            </div>
            <div className="w-px h-12 bg-border" />
            <div className="text-center">
              <div className="text-2xl font-bold mb-1">Arc</div>
              <div className="text-sm text-muted-foreground">Powered</div>
            </div>
          </div>

          {/* CTA buttons - minimal */}
          <div 
            className={`flex flex-col sm:flex-row gap-4 justify-center items-center ${mounted ? 'animate-pixel-fade-in' : 'opacity-0'}`}
            style={{ animationDelay: '0.7s' }}
          >
            <Button 
              size="lg" 
              className="bg-primary text-primary-foreground hover:bg-primary/90 border-0 px-8 py-6 text-base font-medium transition-all duration-300 hover:scale-105"
            >
              Get Started
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-border text-foreground hover:bg-accent hover:text-accent-foreground px-8 py-6 text-base font-medium transition-all duration-300"
            >
              Learn More
            </Button>
          </div>

          {/* Bottom indicator */}
          <div 
            className={`mt-20 text-center ${mounted ? 'animate-pixel-fade-in' : 'opacity-0'}`}
            style={{ animationDelay: '0.9s' }}
          >
            <div className="inline-block w-px h-16 bg-border animate-float" />
          </div>
        </div>
      </div>
    </section>
  );
};


