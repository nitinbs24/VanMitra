
import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'Van Mitra Atlas',
  description: 'An AI-Powered Atlas for Forest Rights',
  icons: {
    icon: `data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3e%3cg fill='hsl(120 25% 55%)'%3e%3cpath d='M50,10 a40,40 0 1,1 0,80 a40,40 0 1,1 0,-80' fill-opacity='0.1' /%3e%3cpath d='M50 25 C 60 25, 65 30, 65 40 L 65 60 C 65 70, 60 75, 50 75 C 40 75, 35 70, 35 60 L 35 40 C 35 30, 40 25, 50 25' fill='none' stroke='hsl(120 25% 55%)' stroke-width='5' /%3e%3cpath d='M50 35 C 55 35, 57 38, 57 43 L 57 57 C 57 62, 55 65, 50 65 C 45 65, 43 62, 43 57 L 43 43 C 43 38, 45 35, 50 35' fill='hsl(45 50% 88%)' /%3e%3ccircle cx='50' cy='50' r='3' fill='hsl(40 50% 98%)' /%3e%3c/g%3e%3c/svg%3e`,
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
