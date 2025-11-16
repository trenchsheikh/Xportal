'use client';

import React, { useEffect, useState } from 'react';
import { Hero } from './Hero';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Boxes } from '@/components/ui/background-boxes';
import { AgentNetwork } from './AgentNetwork';

export const LandingPage: React.FC = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      <div className="absolute inset-0 w-full h-full bg-background z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
      <Boxes className="fixed inset-0 z-10" />
      <div className="relative z-20 pointer-events-none">
        <div className="pointer-events-auto">
          <Hero />
      
      {/* How it works */}
      <section className="relative py-32 px-6 border-t border-border overflow-hidden pointer-events-none">
        <div className="container mx-auto max-w-6xl relative z-20 pointer-events-auto">
          <div 
            className={`text-center mb-16 ${mounted ? 'animate-pixel-fade-in' : 'opacity-0'}`}
            style={{ animationDelay: '0.1s' }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">How It Works</h2>
            <p className="text-muted-foreground text-sm max-w-xl mx-auto">
              Your personal AI traders work autonomously behind the scenes
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className={`${mounted ? 'animate-pixel-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
              <div className="text-3xl font-bold mb-3">Scan</div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Micro-agents continuously scan markets for opportunities
              </p>
            </div>
            
            <div className={`${mounted ? 'animate-pixel-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
              <div className="text-3xl font-bold mb-3">Score</div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Evaluate and score each opportunity based on data
              </p>
            </div>
            
            <div className={`${mounted ? 'animate-pixel-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
              <div className="text-3xl font-bold mb-3">Evaluate</div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Assess risk and changing market conditions in real-time
              </p>
            </div>
            
            <div className={`${mounted ? 'animate-pixel-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.5s' }}>
              <div className="text-3xl font-bold mb-3">Trade</div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Execute USDC outcome share trades rationally and autonomously
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Agent Network */}
      <AgentNetwork />

      {/* Benefits */}
      <section className="relative py-32 px-6 border-t border-border overflow-hidden pointer-events-none">
        <div className="container mx-auto max-w-6xl relative z-20 pointer-events-auto">
          <div className="grid md:grid-cols-3 gap-16">
            <div className={`${mounted ? 'animate-pixel-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.1s' }}>
              <div className="text-4xl font-bold mb-4">01</div>
              <h3 className="text-xl font-semibold mb-3">Continuous Liquidity</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                AI agents provide 24/7 liquidity, ensuring markets stay active and accessible
              </p>
            </div>
            
            <div className={`${mounted ? 'animate-pixel-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
              <div className="text-4xl font-bold mb-4">02</div>
              <h3 className="text-xl font-semibold mb-3">Smarter Pricing</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Data-driven agents evaluate opportunities rationally, leading to more accurate market prices
              </p>
            </div>
            
            <div className={`${mounted ? 'animate-pixel-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
              <div className="text-4xl font-bold mb-4">03</div>
              <h3 className="text-xl font-semibold mb-3">You Stay in Control</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Monitor and manage your agents while they handle the heavy lifting behind the scenes
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Platform details */}
      <section className="relative py-32 px-6 border-t border-border overflow-hidden pointer-events-none">
        <div className="container mx-auto max-w-4xl relative z-20 pointer-events-auto">
          <div 
            className={`text-center mb-12 ${mounted ? 'animate-pixel-fade-in' : 'opacity-0'}`}
            style={{ animationDelay: '0.1s' }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">Built on Circle Arc</h2>
            <p className="text-muted-foreground text-sm max-w-2xl mx-auto leading-relaxed">
              A USDC-native prediction market experience with seamless, intelligent trading powered by personal AI analysts
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 mt-12">
            <div className={`${mounted ? 'animate-pixel-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
              <div className="text-lg font-semibold mb-2">USDC-Native</div>
              <p className="text-muted-foreground text-sm">
                All trading happens in USDC on Circle Arc for stable, predictable transactions
              </p>
            </div>
            <div className={`${mounted ? 'animate-pixel-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
              <div className="text-lg font-semibold mb-2">Autonomous Agents</div>
              <p className="text-muted-foreground text-sm">
                Personal micro-agents that work continuously to optimize your trading strategy
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Minimal CTA section */}
      <section className="relative py-32 px-6 border-t border-border overflow-hidden pointer-events-none">
        <div className="container mx-auto max-w-4xl text-center relative z-20 pointer-events-auto">
          <div className={`${mounted ? 'animate-pixel-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.1s' }}>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              Ready to deploy your AI traders?
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              Create your first micro-agent and experience seamless, intelligent prediction markets
            </p>
            <Button 
              size="lg" 
              className="bg-primary text-primary-foreground hover:bg-primary/90 border-0 px-8 py-6 text-base font-medium transition-all duration-300 hover:scale-105"
            >
              Get Started
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer - minimal */}
      <footer className="relative py-12 px-6 border-t border-border overflow-hidden pointer-events-none">
        <div className="container mx-auto max-w-6xl relative z-20 pointer-events-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-muted-foreground">
              © 2024 Xportal. Built on Circle Arc.
            </div>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">Docs</a>
              <a href="#" className="hover:text-foreground transition-colors">GitHub</a>
              <a href="#" className="hover:text-foreground transition-colors">Twitter</a>
            </div>
          </div>
        </div>
      </footer>
        </div>
      </div>
    </div>
  );
};


