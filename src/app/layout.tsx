
import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';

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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
