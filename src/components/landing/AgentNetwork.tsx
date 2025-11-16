'use client';

import React, { useRef, useEffect, useState, forwardRef } from 'react';
import { AnimatedBeam } from '@/components/ui/animated-beam';
import { 
  Activity,
  Brain,
  BarChart3,
  LineChart,
  AlertCircle,
  Gauge,
  Newspaper,
  TrendingUp,
  Target,
  Zap,
  Coins,
  Network,
  GitMerge
} from 'lucide-react';
import { cn } from '@/lib/utils';

const Circle = forwardRef<
  HTMLDivElement,
  { className?: string; children?: React.ReactNode }
>(({ className, children }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "z-30 flex size-12 items-center justify-center rounded-full border-2 bg-white p-3 shadow-[0_0_20px_-12px_rgba(0,0,0,0.8)]",
        className,
      )}
    >
      {children}
    </div>
  );
});

Circle.displayName = "Circle";

export const AgentNetwork: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Refs matching the example structure
  const agent1Ref = useRef<HTMLDivElement>(null);
  const agent2Ref = useRef<HTMLDivElement>(null);
  const agent3Ref = useRef<HTMLDivElement>(null);
  const centralHubRef = useRef<HTMLDivElement>(null);
  const volumeRef = useRef<HTMLDivElement>(null);
  const priceActionRef = useRef<HTMLDivElement>(null);
  const sentimentRef = useRef<HTMLDivElement>(null);
  const marketDataRef = useRef<HTMLDivElement>(null);
  const newsRef = useRef<HTMLDivElement>(null);
  const trendsRef = useRef<HTMLDivElement>(null);
  const riskRef = useRef<HTMLDivElement>(null);
  const liquidityRef = useRef<HTMLDivElement>(null);
  
  // Prediction markets and execution refs
  const predictionMarket1Ref = useRef<HTMLDivElement>(null);
  const predictionMarket2Ref = useRef<HTMLDivElement>(null);
  const predictionMarket3Ref = useRef<HTMLDivElement>(null);
  const executionRef = useRef<HTMLDivElement>(null);

  // Color scheme for agents
  const agentColors = {
    agent1: { 
      color: '#22c55e', // green
      gradientStart: '#22c55e',
      gradientStop: '#16a34a'
    },
    agent2: { 
      color: '#ef4444', // red
      gradientStart: '#ef4444',
      gradientStop: '#dc2626'
    },
    agent3: { 
      color: '#3b82f6', // blue
      gradientStart: '#3b82f6',
      gradientStop: '#2563eb'
    },
  };

  // Data sources with labels
  const dataSources = [
    { ref: volumeRef, name: 'Volume', icon: <Icons.volume /> },
    { ref: priceActionRef, name: 'Price Action', icon: <Icons.priceAction /> },
    { ref: sentimentRef, name: 'Sentiment', icon: <Icons.sentiment /> },
    { ref: marketDataRef, name: 'Market Data', icon: <Icons.marketData /> },
    { ref: newsRef, name: 'News', icon: <Icons.news /> },
    { ref: trendsRef, name: 'Trends', icon: <Icons.trends /> },
    { ref: riskRef, name: 'Risk', icon: <Icons.risk /> },
    { ref: liquidityRef, name: 'Liquidity', icon: <Icons.liquidity /> },
  ];

  // Connections: Data Sources -> Agents (agents GET data)
  const dataToAgentConnections = [
    // Agent 1 (Volume/Price Specialist) - GREEN - FROM data source TO agent
    { from: volumeRef, to: agent1Ref, color: agentColors.agent1 },
    { from: priceActionRef, to: agent1Ref, color: agentColors.agent1 },
    { from: marketDataRef, to: agent1Ref, color: agentColors.agent1 },
    { from: trendsRef, to: agent1Ref, color: agentColors.agent1 },
    
    // Agent 2 (Sentiment/News Specialist) - RED
    { from: sentimentRef, to: agent2Ref, color: agentColors.agent2 },
    { from: newsRef, to: agent2Ref, color: agentColors.agent2 },
    { from: trendsRef, to: agent2Ref, color: agentColors.agent2 },
    { from: riskRef, to: agent2Ref, color: agentColors.agent2 },
    
    // Agent 3 (Risk/Liquidity Specialist) - BLUE
    { from: riskRef, to: agent3Ref, color: agentColors.agent3 },
    { from: liquidityRef, to: agent3Ref, color: agentColors.agent3 },
    { from: marketDataRef, to: agent3Ref, color: agentColors.agent3 },
    { from: volumeRef, to: agent3Ref, color: agentColors.agent3 },
  ];

  // Connections: Agents -> Prediction Markets (agents CREATE predictions)
  const agentToMarketConnections = [
    { from: agent1Ref, to: predictionMarket1Ref, color: agentColors.agent1 },
    { from: agent2Ref, to: predictionMarket2Ref, color: agentColors.agent2 },
    { from: agent3Ref, to: predictionMarket3Ref, color: agentColors.agent3 },
  ];

  // Connections: Prediction Markets -> Execution (markets EXECUTE trades)
  const marketToExecutionConnections = [
    { from: predictionMarket1Ref, to: executionRef, color: agentColors.agent1 },
    { from: predictionMarket2Ref, to: executionRef, color: agentColors.agent2 },
    { from: predictionMarket3Ref, to: executionRef, color: agentColors.agent3 },
  ];

  // Central hub aggregates all data sources and connects to all agents
  const hubConnections = [
    { from: volumeRef, to: centralHubRef },
    { from: priceActionRef, to: centralHubRef },
    { from: sentimentRef, to: centralHubRef },
    { from: marketDataRef, to: centralHubRef },
    { from: newsRef, to: centralHubRef },
    { from: trendsRef, to: centralHubRef },
    { from: riskRef, to: centralHubRef },
    { from: liquidityRef, to: centralHubRef },
    { from: centralHubRef, to: agent1Ref },
    { from: centralHubRef, to: agent2Ref },
    { from: centralHubRef, to: agent3Ref },
  ];

  return (
    <section className="relative py-32 px-6 border-t border-border overflow-visible pointer-events-none">
      <div className="container mx-auto max-w-[1400px] relative z-20 pointer-events-auto">
        <div 
          className={`text-center mb-20 ${mounted ? 'animate-pixel-fade-in' : 'opacity-0'}`}
          style={{ animationDelay: '0.1s' }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Agent Network</h2>
          <p className="text-muted-foreground text-base max-w-2xl mx-auto leading-relaxed">
            Specialized AI agents continuously scan data sources and market signals to make informed predictions. Each agent focuses on different aspects of market analysis.
          </p>
        </div>

        <div 
          ref={containerRef}
          className="relative flex h-[700px] w-full items-center justify-center overflow-visible p-10"
        >
          <div className="flex size-full max-w-[1200px] flex-row items-stretch justify-between gap-8">
            {/* Data sources (left side) */}
            <div className="flex flex-col justify-center gap-3">
              {dataSources.map((source, index) => (
                <div
                  key={source.name}
                  className={`${mounted ? 'animate-pixel-fade-in' : 'opacity-0'} relative z-30`}
                  style={{ animationDelay: `${0.5 + index * 0.1}s` }}
                >
                  <div className="flex flex-col items-center">
                    <Circle ref={source.ref} className="hover:scale-105 transition-transform duration-200">
                      {source.icon}
                    </Circle>
                    <div className="mt-2 text-center">
                      <p className="text-xs font-medium text-foreground">{source.name}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Agents (middle left) */}
            <div className="flex flex-col justify-center gap-8">
              <div className={`${mounted ? 'animate-pixel-fade-in' : 'opacity-0'} relative z-30`} style={{ animationDelay: '0.1s' }}>
                <div className="flex flex-col items-center">
                  <Circle ref={agent1Ref} className="border-green-500 border-[3px] shadow-[0_0_20px_-8px_rgba(34,197,94,0.5)]">
                    <Icons.user />
                  </Circle>
                  <div className="mt-3 text-center">
                    <p className="text-sm font-semibold text-foreground">Agent Alpha</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Technical Analysis</p>
                  </div>
                </div>
              </div>
              <div className={`${mounted ? 'animate-pixel-fade-in' : 'opacity-0'} relative z-30`} style={{ animationDelay: '0.2s' }}>
                <div className="flex flex-col items-center">
                  <Circle ref={agent2Ref} className="border-red-500 border-[3px] shadow-[0_0_20px_-8px_rgba(239,68,68,0.5)]">
                    <Icons.user />
                  </Circle>
                  <div className="mt-3 text-center">
                    <p className="text-sm font-semibold text-foreground">Agent Beta</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Sentiment Analysis</p>
                  </div>
                </div>
              </div>
              <div className={`${mounted ? 'animate-pixel-fade-in' : 'opacity-0'} relative z-30`} style={{ animationDelay: '0.3s' }}>
                <div className="flex flex-col items-center">
                  <Circle ref={agent3Ref} className="border-blue-500 border-[3px] shadow-[0_0_20px_-8px_rgba(59,130,246,0.5)]">
                    <Icons.user />
                  </Circle>
                  <div className="mt-3 text-center">
                    <p className="text-sm font-semibold text-foreground">Agent Gamma</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Risk Management</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Central AI Hub (middle) */}
            <div className="flex flex-col justify-center relative z-40">
              <div className={`${mounted ? 'animate-pixel-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
                <div className="flex flex-col items-center">
                  <Circle ref={centralHubRef} className="size-16 border-[3px] border-foreground/20 shadow-[0_0_30px_-10px_rgba(255,255,255,0.3)] relative z-40">
                    <Icons.aggregator />
                  </Circle>
                  <div className="mt-3 text-center">
                    <p className="text-xs font-medium text-foreground">Aggregator</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Data Hub</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Prediction Markets (middle right) */}
            <div className="flex flex-col justify-center gap-8">
              <div className={`${mounted ? 'animate-pixel-fade-in' : 'opacity-0'} relative z-30`} style={{ animationDelay: '0.6s' }}>
                <div className="flex flex-col items-center">
                  <Circle ref={predictionMarket1Ref} className="border-green-500/50 border-[3px]">
                    <Icons.predictionMarket />
                  </Circle>
                  <div className="mt-3 text-center">
                    <p className="text-xs font-medium text-foreground">Market 1</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Technical</p>
                  </div>
                </div>
              </div>
              <div className={`${mounted ? 'animate-pixel-fade-in' : 'opacity-0'} relative z-30`} style={{ animationDelay: '0.7s' }}>
                <div className="flex flex-col items-center">
                  <Circle ref={predictionMarket2Ref} className="border-red-500/50 border-[3px]">
                    <Icons.predictionMarket />
                  </Circle>
                  <div className="mt-3 text-center">
                    <p className="text-xs font-medium text-foreground">Market 2</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Sentiment</p>
                  </div>
                </div>
              </div>
              <div className={`${mounted ? 'animate-pixel-fade-in' : 'opacity-0'} relative z-30`} style={{ animationDelay: '0.8s' }}>
                <div className="flex flex-col items-center">
                  <Circle ref={predictionMarket3Ref} className="border-blue-500/50 border-[3px]">
                    <Icons.predictionMarket />
                  </Circle>
                  <div className="mt-3 text-center">
                    <p className="text-xs font-medium text-foreground">Market 3</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Risk</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Execution (right side) */}
            <div className="flex flex-col justify-center">
              <div className={`${mounted ? 'animate-pixel-fade-in' : 'opacity-0'} relative z-30`} style={{ animationDelay: '0.9s' }}>
                <div className="flex flex-col items-center">
                  <Circle ref={executionRef} className="size-16 border-[3px] border-foreground/30 shadow-[0_0_30px_-10px_rgba(255,255,255,0.4)]">
                    <Icons.execution />
                  </Circle>
                  <div className="mt-3 text-center">
                    <p className="text-xs font-medium text-foreground">Execution</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Trades</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Animated beams - Data Sources -> Agents (agents GET data) */}
          {dataToAgentConnections.map((conn, index) => (
            <AnimatedBeam
              key={`data-to-agent-${index}`}
              containerRef={containerRef}
              fromRef={conn.from}
              toRef={conn.to}
              duration={3}
              delay={index * 0.1}
              pathOpacity={0.4}
              pathWidth={2}
              pathColor={conn.color.color}
              gradientStartColor={conn.color.gradientStart}
              gradientStopColor={conn.color.gradientStop}
            />
          ))}

          {/* Animated beams - Agents -> Prediction Markets (agents CREATE predictions) */}
          {agentToMarketConnections.map((conn, index) => (
            <AnimatedBeam
              key={`agent-to-market-${index}`}
              containerRef={containerRef}
              fromRef={conn.from}
              toRef={conn.to}
              duration={3}
              delay={index * 0.2}
              pathOpacity={0.5}
              pathWidth={2.5}
              pathColor={conn.color.color}
              gradientStartColor={conn.color.gradientStart}
              gradientStopColor={conn.color.gradientStop}
            />
          ))}

          {/* Animated beams - Prediction Markets -> Execution (markets EXECUTE trades) */}
          {marketToExecutionConnections.map((conn, index) => (
            <AnimatedBeam
              key={`market-to-execution-${index}`}
              containerRef={containerRef}
              fromRef={conn.from}
              toRef={conn.to}
              duration={3}
              delay={index * 0.15}
              pathOpacity={0.5}
              pathWidth={2.5}
              pathColor={conn.color.color}
              gradientStartColor={conn.color.gradientStart}
              gradientStopColor={conn.color.gradientStop}
            />
          ))}

          {/* Animated beams - central hub aggregates all data and distributes to agents */}
          {hubConnections.map((conn, index) => {
            // Determine color based on destination agent
            let color = { color: '#ffffff', gradientStart: '#ffffff', gradientStop: '#ffffff' };
            if (conn.to === agent1Ref) {
              color = agentColors.agent1;
            } else if (conn.to === agent2Ref) {
              color = agentColors.agent2;
            } else if (conn.to === agent3Ref) {
              color = agentColors.agent3;
            }
            
            return (
              <AnimatedBeam
                key={`hub-${index}`}
                containerRef={containerRef}
                fromRef={conn.from}
                toRef={conn.to}
                duration={3}
                delay={index * 0.05}
                pathOpacity={conn.to === agent1Ref || conn.to === agent2Ref || conn.to === agent3Ref ? 0.2 : 0.1}
                pathWidth={conn.to === agent1Ref || conn.to === agent2Ref || conn.to === agent3Ref ? 1.5 : 1}
                pathColor={color.color}
                gradientStartColor={color.gradientStart}
                gradientStopColor={color.gradientStop}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

// Trading-focused icons
const Icons = {
  user: () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#000000"
      strokeWidth="2"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  ),
  aggregator: () => (
    <Network className="w-8 h-8 text-black" />
  ),
  volume: () => (
    <Activity className="w-6 h-6 text-black" />
  ),
  priceAction: () => (
    <LineChart className="w-6 h-6 text-black" />
  ),
  sentiment: () => (
    <Brain className="w-6 h-6 text-black" />
  ),
  marketData: () => (
    <BarChart3 className="w-6 h-6 text-black" />
  ),
  news: () => (
    <Newspaper className="w-6 h-6 text-black" />
  ),
  trends: () => (
    <TrendingUp className="w-6 h-6 text-black" />
  ),
  risk: () => (
    <AlertCircle className="w-6 h-6 text-black" />
  ),
  liquidity: () => (
    <Gauge className="w-6 h-6 text-black" />
  ),
  predictionMarket: () => (
    <Target className="w-6 h-6 text-black" />
  ),
  execution: () => (
    <Zap className="w-8 h-8 text-black" />
  ),
};

