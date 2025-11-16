'use client';

import React, { forwardRef, useRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface AnimatedBeamProps {
  className?: string;
  containerRef?: React.RefObject<HTMLDivElement>;
  fromRef: React.RefObject<HTMLDivElement>;
  toRef: React.RefObject<HTMLDivElement>;
  curvature?: number;
  reverse?: boolean;
  pathColor?: string;
  pathWidth?: number;
  pathOpacity?: number;
  gradientStartColor?: string;
  gradientStopColor?: string;
  delay?: number;
  duration?: number;
}

export const AnimatedBeam = forwardRef<SVGSVGElement, AnimatedBeamProps>(
  (
    {
      className,
      containerRef,
      fromRef,
      toRef,
      curvature = 0,
      reverse = false,
      duration = 3,
      delay = 0,
      pathColor = '#ffffff',
      pathWidth = 2,
      pathOpacity = 0.2,
      gradientStartColor = '#ffffff',
      gradientStopColor = '#ffffff',
      ...props
    },
    ref
  ) => {
    const id = React.useId();

    const pathRef = useRef<SVGPathElement>(null);
    const dotPathRef = useRef<SVGPathElement>(null);
    const svgRef = useRef<SVGSVGElement>(null);

    React.useEffect(() => {
      const updatePath = () => {
        if (!fromRef.current || !toRef.current || !pathRef.current || !dotPathRef.current || !svgRef.current || !containerRef?.current) {
          return;
        }

        const fromRect = fromRef.current.getBoundingClientRect();
        const toRect = toRef.current.getBoundingClientRect();
        const containerRect = containerRef.current.getBoundingClientRect();

        const fromX = fromRect.left - containerRect.left + fromRect.width / 2;
        const fromY = fromRect.top - containerRect.top + fromRect.height / 2;
        const toX = toRect.left - containerRect.left + toRect.width / 2;
        const toY = toRect.top - containerRect.top + toRect.height / 2;

        const midX = (fromX + toX) / 2;
        const midY = (fromY + toY) / 2;

        const dx = toX - fromX;
        const dy = toY - fromY;
        const distance = Math.sqrt(dx * dx + dy * dy);

        const curvatureOffset = distance * curvature;

        const path = `M ${fromX} ${fromY} Q ${midX} ${midY - curvatureOffset} ${toX} ${toY}`;

        pathRef.current.setAttribute('d', path);
        if (dotPathRef.current) {
          dotPathRef.current.setAttribute('d', path);
        }

        // Set SVG to cover full container
        if (containerRef.current) {
          const containerWidth = containerRef.current.offsetWidth;
          const containerHeight = containerRef.current.offsetHeight;
          svgRef.current.setAttribute('width', containerWidth.toString());
          svgRef.current.setAttribute('height', containerHeight.toString());
        }
      };

      // Small delay to ensure refs are ready
      const timeout = setTimeout(() => {
        updatePath();
      }, 100);

      const interval = setInterval(updatePath, 100);

      return () => {
        clearTimeout(timeout);
        clearInterval(interval);
      };
    }, [fromRef, toRef, containerRef, curvature]);

    return (
      <svg
        ref={(node) => {
          svgRef.current = node;
          if (typeof ref === 'function') {
            ref(node);
          } else if (ref) {
            (ref as React.MutableRefObject<SVGSVGElement | null>).current = node;
          }
        }}
        className={cn('pointer-events-none absolute left-0 top-0 transform-gpu', className)}
        width="100%"
        height="100%"
        style={{ overflow: 'visible', zIndex: 1 }}
        {...props}
      >
        <defs>
          <linearGradient id={`gradient-${id}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={gradientStartColor} stopOpacity="0" />
            <stop offset="50%" stopColor={gradientStartColor} stopOpacity={pathOpacity} />
            <stop offset="100%" stopColor={gradientStopColor} stopOpacity="0" />
          </linearGradient>
          <radialGradient id={`dot-gradient-${id}`}>
            <stop offset="0%" stopColor={gradientStartColor} stopOpacity="1" />
            <stop offset="100%" stopColor={gradientStartColor} stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* Base path - static background */}
        <path
          ref={pathRef}
          d=""
          fill="none"
          stroke={pathColor}
          strokeWidth={pathWidth}
          strokeOpacity={pathOpacity * 0.2}
        />
        {/* Animated shooting beam with moving gradient */}
        <motion.path
          ref={pathRef}
          d=""
          fill="none"
          stroke={`url(#gradient-${id})`}
          strokeWidth={pathWidth}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ 
            pathLength: 1,
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration,
            delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        {/* Shooting dot that travels along the path */}
        <motion.circle
          r={pathWidth * 1.5}
          fill={`url(#dot-gradient-${id})`}
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration,
            delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <animateMotion
            dur={`${duration}s`}
            repeatCount="indefinite"
            begin={`${delay}s`}
            calcMode="linear"
          >
            <mpath href={`#dot-path-${id}`} />
          </animateMotion>
        </motion.circle>
        {/* Hidden path for the dot to follow */}
        <path
          id={`dot-path-${id}`}
          ref={dotPathRef}
          d=""
          fill="none"
          stroke="transparent"
          strokeWidth="1"
        />
      </svg>
    );
  }
);

AnimatedBeam.displayName = 'AnimatedBeam';

