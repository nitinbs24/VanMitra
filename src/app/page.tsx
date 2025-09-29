import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function LandingPage() {
  const backgroundImage = PlaceHolderImages.find(
    (img) => img.id === 'forest-background'
  );

  if (!backgroundImage) {
    return null;
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <Image
        src={backgroundImage.imageUrl}
        alt={backgroundImage.description}
        fill
        className="object-cover"
        data-ai-hint={backgroundImage.imageHint}
        priority
      />
      <div className="absolute inset-0 bg-background/80" />

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center p-4 text-center text-primary-foreground">
        <main className="flex w-full max-w-4xl flex-col items-center justify-center space-y-12">
          <header className="flex animate-in fade-in slide-in-from-top-12 duration-1000 ease-out flex-col items-center space-y-4">
            <h1 className="font-headline text-6xl font-bold tracking-tight md:text-7xl lg:text-8xl">
              Van Mitra
            </h1>
            <p className="max-w-2xl text-lg text-primary-foreground/80 md:text-xl">
              Empowering Forest Communities. Protecting Our Natural Heritage.
            </p>
          </header>

          <div className="w-full animate-in fade-in slide-in-from-bottom-12 duration-1000 ease-out delay-200">
            <Card className="mx-auto max-w-3xl border-white/20 bg-black/30 text-primary-foreground shadow-2xl backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-center font-headline text-3xl">
                  An AI-Powered Atlas for Forest Rights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-base leading-relaxed text-primary-foreground/90 sm:text-lg">
                  Van Mitra is a decision support system designed to protect and
                  enforce the Forest Rights Act (FRA). We use AI and geospatial
                  data to provide a clear, unified view of forest land, monitor
                  for threats, and empower both administrative bodies and local
                  communities.
                </p>
              </CardContent>
            </Card>
          </div>

          <section className="flex animate-in fade-in slide-in-from-bottom-12 duration-1000 ease-out delay-400 flex-col items-center space-y-6">
            <p className="text-lg font-medium">Please select your login portal:</p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link href="/admin/login" passHref>
                <Button size="lg" className="w-56" variant="default">
                  Admin Login
                </Button>
              </Link>
              <Link href="/community/login" passHref>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-56 border-accent text-accent hover:bg-accent hover:text-accent-foreground"
                >
                  Community Login
                </Button>
              </Link>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
