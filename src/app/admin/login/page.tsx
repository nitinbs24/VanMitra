
'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { VanMitraLogo } from '@/components/ui/logo';

export default function AdminLoginPage() {
  const router = useRouter();
  const backgroundImage = PlaceHolderImages.find(
    (img) => img.id === 'forest-background'
  );

  if (!backgroundImage) {
    return null;
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/admin/dashboard');
  };

  return (
    <div className="relative min-h-screen w-full">
      <Image
        src={backgroundImage.imageUrl}
        alt={backgroundImage.description}
        fill
        className="object-cover"
        data-ai-hint={backgroundImage.imageHint}
        priority
      />
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center p-4">
        <div className="mb-8 flex flex-col items-center text-primary-foreground">
          <VanMitraLogo className="mb-4 h-16 w-16" />
          <h1 className="font-headline text-5xl font-bold">Van Mitra</h1>
        </div>
        <Card className="w-full max-w-sm border-white/20 bg-black/30 text-primary-foreground shadow-2xl">
          <CardHeader>
            <CardTitle className="text-center text-2xl">
              Administrator Portal
            </CardTitle>
            <CardDescription className="text-center text-primary-foreground/80">
              Enter your credentials to access the dashboard.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@example.com"
                  required
                  className="bg-transparent text-primary-foreground"
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <Link
                    href="#"
                    className="text-sm text-primary-foreground/80 underline-offset-4 hover:underline"
                  >
                    Forgot Password?
                  </Link>
                </div>
                <Input
                  id="password"
                  type="password"
                  required
                  className="bg-transparent text-primary-foreground"
                />
              </div>
              <Button type="submit" className="w-full">
                Login
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
