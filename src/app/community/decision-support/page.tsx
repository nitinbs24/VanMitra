
'use client';

import { useState } from 'react';
import {
  Home,
  Upload,
  Lightbulb,
  Flag,
  Binoculars,
  Droplet,
  HeartPulse,
  Users,
  Globe,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { VanMitraLogo } from '@/components/ui/logo';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const claims = [
  {
    id: 'A789',
    label: 'Claim #A789 - Community Forest Resource in Mandla, Madhya Pradesh',
  },
  {
    id: 'B456',
    label: 'Claim #B456 - Individual Forest Rights in Dhalai, Tripura',
  },
];

const recommendations = {
  A789: [
    {
      title: 'Jal Jeevan Mission & MGNREGA',
      improvement:
        'Construct Water Harvesting Structures (Check Dams, Ponds)',
      reason:
        "Your claim details indicate a dry, arid region. Using MGNREGA for labor to build check dams and farm ponds, supported by the Jal Jeevan Mission for infrastructure, will solve water scarcity, boost crop yields, and provide local employment.",
      icon: Droplet,
    },
  ],
  B456: [
    {
      title: 'National Rural Livelihoods Mission (NRLM)',
      improvement:
        'Start a Non-Timber Forest Produce Cooperative (e.g., bamboo crafts)',
      reason:
        'Your hilly region is rich in bamboo. The NRLM provides financial aid and training to Self-Help Groups (SHGs), allowing your community to create a sustainable business from local resources and generate non-farm income.',
      icon: Users,
    },
    {
      title: 'Pradhan Mantri Jan Arogya Yojana (PM-JAY)',
      improvement: 'Secure Health Coverage for All Families',
      reason:
        'For remote communities, unexpected medical costs can be devastating. PM-JAY provides free health insurance, ensuring every family has access to quality healthcare without financial burden.',
      icon: HeartPulse,
    },
  ],
};

type Recommendation = (typeof recommendations)['A789'][0];

export default function DecisionSupportPage() {
  const [selectedClaimId, setSelectedClaimId] = useState<keyof typeof recommendations | null>(null);
  const [results, setResults] = useState<Recommendation[]>([]);

  const handleFindSchemes = () => {
    if (selectedClaimId) {
      setResults(recommendations[selectedClaimId]);
    }
  };

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background">
        <Sidebar>
          <SidebarHeader>
            <div className="flex items-center gap-2">
              <VanMitraLogo className="size-8" />
              <h2 className="text-lg font-semibold">Community Portal</h2>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton href="/community/dashboard">
                  <Home />
                  Dashboard
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/community/upload-claim">
                  <Upload />
                  Upload Claim
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/community/decision-support" isActive>
                  <Lightbulb />
                  Decision Support
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/community/report-issue">
                  <Flag />
                  Report an Issue
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/community/forest-watchdog">
                  <Binoculars />
                  Forest Watchdog
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
            <Button variant="ghost" href="/">
              Logout
            </Button>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
          <div className="flex h-full flex-col">
            <header className="flex h-14 items-center justify-between gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6">
              <div className="flex items-center gap-4">
                <SidebarTrigger />
                <h1 className="text-xl font-semibold">
                  Decision Support System
                </h1>
              </div>
              <div className="flex items-center gap-2">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="icon">
                      <Globe className="h-4 w-4" />
                      <span className="sr-only">Select Language</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuLabel>Language</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>English</DropdownMenuItem>
                    <DropdownMenuItem>हिंदी (Hindi)</DropdownMenuItem>
                    <DropdownMenuItem>ଓଡ଼ିଆ (Odia)</DropdownMenuItem>
                    <DropdownMenuItem disabled>বাংলা (Bengali)</DropdownMenuItem>
                    <DropdownMenuItem disabled>தமிழ் (Tamil)</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </header>
            <main className="flex-1 space-y-8 p-4 md:p-8">
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline text-3xl">
                    Unlock Your Community's Potential
                  </CardTitle>
                  <CardDescription>
                    Now that your claim is approved, select your claim area
                    below to discover government schemes that can help you
                    improve your livelihood and local infrastructure.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="claim-select">
                      Select Your Approved Claim Area
                    </Label>
                    <Select onValueChange={(value) => setSelectedClaimId(value as keyof typeof recommendations)}>
                      <SelectTrigger id="claim-select">
                        <SelectValue placeholder="Select a claim area..." />
                      </SelectTrigger>
                      <SelectContent>
                        {claims.map((claim) => (
                          <SelectItem key={claim.id} value={claim.id}>
                            {claim.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <Button onClick={handleFindSchemes} disabled={!selectedClaimId}>
                    Find Relevant Schemes
                  </Button>
                </CardContent>
              </Card>

              {results.length > 0 && (
                <div className="space-y-4">
                  <h2 className="text-2xl font-bold tracking-tight">
                    Our Recommendations
                  </h2>
                  <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
                    {results.map((rec) => (
                      <Card key={rec.title} className="flex flex-col">
                        <CardHeader>
                          <div className="flex items-start gap-4">
                            <div className="rounded-lg bg-primary/10 p-3 text-primary">
                              <rec.icon className="size-6" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-muted-foreground">
                                Recommended Yojna
                              </p>
                              <CardTitle>{rec.title}</CardTitle>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="flex-1 space-y-4">
                           <div>
                              <p className="font-semibold">Improvement:</p>
                              <p className="text-muted-foreground">{rec.improvement}</p>
                           </div>
                           <div>
                              <p className="font-semibold">Reason for Recommendation:</p>
                              <p className="text-muted-foreground">{rec.reason}</p>
                           </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </main>
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}

    