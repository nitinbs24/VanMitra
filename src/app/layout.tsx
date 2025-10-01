
import type { Metadata } from 'next';
import { PT_Sans, Playfair_Display } from 'next/font/google';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';

const ptSans = PT_Sans({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-pt-sans',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair-display',
});

export const metadata: Metadata = {
  title: 'Van Mitra Atlas',
  description: 'An AI-Powered Atlas for Forest Rights',
  icons: {
    icon: `data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3e%3cg fill='hsl(120 25% 55%)'%3e%3ccircle cx='50' cy='50' r='40' fill='hsl(48, 33%, 94%)'/%3e%3cpath d='M50 60 C40 70, 40 80, 50 90 C60 80, 60 70, 50 60 Z' fill='hsl(30, 25%, 25%)' /%3e%3cpath d='M50 15 C 65 30, 70 50, 50 70 C 30 50, 35 30, 50 15' stroke='hsl(120, 25%, 55%)' stroke-width='5' fill='hsl(120, 25%, 55%)' /%3e%3c/g%3e%3c/svg%3e`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        'font-body antialiased',
        ptSans.variable,
        playfairDisplay.variable
      )}
      suppressHydrationWarning
    >
      <body>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
