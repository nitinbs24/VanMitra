import { cn } from '@/lib/utils';
import * as React from 'react';

export const VanMitraLogo = ({ className }: { className?: string }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      className={cn('h-8 w-8', className)}
    >
      <g>
        <circle cx="50" cy="50" r="45" fill="hsl(var(--primary))" fillOpacity="0.1" />
        <path
          d="M50 20 C 70 20, 80 30, 80 50 C 80 70, 70 80, 50 80 C 30 80, 20 70, 20 50 C 20 30, 30 20, 50 20"
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth="8"
        />
        <path
          d="M50 35 C 60 35, 65 40, 65 50 C 65 60, 60 65, 50 65 C 40 65, 35 60, 35 50 C 35 40, 40 35, 50 35"
          fill="hsl(var(--primary))"
        />
        <circle cx="50" cy="50" r="5" fill="hsl(var(--primary-foreground))" />
      </g>
    </svg>
  );
};
