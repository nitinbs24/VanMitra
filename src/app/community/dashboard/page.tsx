
import { FileText, Flag, Map, PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export default function CommunityDashboard() {
  const userName = 'Ramu Gond';

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <header className="sticky top-0 z-10 flex h-[60px] items-center justify-between border-b bg-card px-6">
        <h1 className="text-xl font-semibold text-foreground">
          Welcome, {userName}
        </h1>
        <Link href="/community/login" passHref>
          <Button variant="outline">Logout</Button>
        </Link>
      </header>
      <main className="flex-1 p-6 sm:p-8 md:p-10">
        <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="flex flex-col">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="size-5" />
                My Claims
              </CardTitle>
              <CardDescription>
                Check the status of your submitted Forest Rights claims.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col justify-end">
              <div className="space-y-2">
                <p className="font-medium">Claim #FRA001:</p>
                <Badge variant="outline">Pending</Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="flex flex-col hover:bg-muted/50 transition-colors">
             <Link href="#" className="flex flex-1 flex-col">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <PlusCircle className="size-5" />
                        Upload a New Claim
                    </CardTitle>
                    <CardDescription>
                        Start a new application to claim your Forest Rights.
                    </CardDescription>
                </CardHeader>
                <CardContent className="flex-1" />
            </Link>
          </Card>

          <Card className="flex flex-col hover:bg-muted/50 transition-colors">
            <Link href="#" className="flex flex-1 flex-col">
                <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Flag className="size-5" />
                    Raise a Dispute
                </CardTitle>
                <CardDescription>
                    Report an issue or notify officials about an encroachment.
                </CardDescription>
                </CardHeader>
                <CardContent className="flex-1" />
            </Link>
          </Card>

          <Card className="flex flex-col hover:bg-muted/50 transition-colors">
            <Link href="#" className="flex flex-1 flex-col">
                <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Map className="size-5" />
                    View Local Area Map
                </CardTitle>
                <CardDescription>
                    See a map of your claimed area and community resources.
                </CardDescription>
                </CardHeader>
                <CardContent className="flex-1" />
            </Link>
          </Card>
        </div>
      </main>
    </div>
  );
}
