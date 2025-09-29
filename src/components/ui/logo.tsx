import { cn } from '@/lib/utils';
import * as React from 'react';

export const VanMitraLogo = ({ className }: { className?: string }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      className={cn('h-8 w-8', className)}
    >
      <g fill="hsl(var(--primary))">
        <path d="M50,10 a40,40 0 1,1 0,80 a40,40 0 1,1 0,-80" fillOpacity="0.1" />
        <path
          d="M50 25 C 60 25, 65 30, 65 40 L 65 60 C 65 70, 60 75, 50 75 C 40 75, 35 70, 35 60 L 35 40 C 35 30, 40 25, 50 25"
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth="5"
        />
        <path
          d="M50 35 C 55 35, 57 38, 57 43 L 57 57 C 57 62, 55 65, 50 65 C 45 65, 43 62, 43 57 L 43 43 C 43 38, 45 35, 50 35"
          fill="hsl(var(--accent))"
        />
        <circle cx="50" cy="50" r="3" fill="hsl(var(--primary-foreground))" />
      </g>
    </svg>
  );
};
