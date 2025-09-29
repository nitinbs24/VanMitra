import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function CommunityLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold">
            Community Login
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-center text-muted-foreground">
            This is the placeholder login page for community members.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
