
'use client';

import { useState } from 'react';
import {
  AlertTriangle,
  FileText,
  Gavel,
  Globe,
  Home,
  Map,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const claims = [
  {
    id: 'claim-1024',
    summary:
      'Claim #1024 - Odisha: A landless tribal community of 50 families, primarily dependent on seasonal agricultural labor. The area is drought-prone with limited non-farm employment.',
    recommendation: {
      title: 'Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA)',
      description:
        'Provides a legal guarantee for one hundred days of wage employment in every financial year to adult members of any rural household willing to do public work-related unskilled manual work.',
      reason:
        "This scheme directly addresses the community's need for employment, especially during the non-agricultural season in a drought-prone area.",
    },
  },
  {
    id: 'claim-2351',
    summary:
      'Claim #2351 - Tripura: A remote forest-dwelling community that has secured community rights. Health records show high rates of malnutrition and water-borne diseases.',
    recommendation: {
      title: 'Pradhan Mantri Jan Arogya Yojana (PM-JAY / DAJGUA)',
      description:
        'Provides health insurance coverage for secondary and tertiary care hospitalization to poor and vulnerable families.',
      reason:
        'This scheme is critical for addressing the high rates of disease and malnutrition by providing access to necessary healthcare facilities without financial hardship.',
    },
  },
  {
    id: 'claim-4112',
    summary:
      'Claim #4112 - Madhya Pradesh: A village of subsistence farmers who have secured rights to a forest area. Their primary challenge is the lack of a reliable irrigation source for their farmlands.',
    recommendation: {
      title: 'Jal Jeevan Mission',
      description:
        'Aims to provide safe and adequate drinking water through individual household tap connections to all households in rural India.',
      reason:
        "This scheme directly solves the community's core problem of lacking a reliable water source for both domestic use and irrigation, enhancing their agricultural productivity.",
    },
  },
];

type Recommendation = (typeof claims)[number]['recommendation'] | null;

export default function DecisionSupportPage() {
  const [selectedClaimId, setSelectedClaimId] = useState<string | null>(null);
  const [recommendation, setRecommendation] = useState<Recommendation>(null);

  const handleGenerate = () => {
    const claim = claims.find((c) => c.id === selectedClaimId);
    setRecommendation(claim ? claim.recommendation : null);
  };

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background">
        <Sidebar>
          <SidebarHeader>
            <div className="flex items-center gap-2">
              <VanMitraLogo className="size-8" />
              <h2 className="text-lg font-semibold">Van Mitra - Admin</h2>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton href="/admin/dashboard">
                  <Home />
                  Dashboard
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/admin/decision-support" isActive>
                  <FileText />
                  Decision Support System
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/admin/forest-watchdog">
                  <AlertTriangle />
                  Forest Watchdog
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/admin/claim-management">
                  <Map />
                  Claim Management
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/admin/dispute-center">
                  <Gavel />
                  Dispute Center
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter className="items-center">
            <Button variant="ghost" href="/">Logout</Button>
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
                    Scheme Recommendation Engine
                  </CardTitle>
                  <CardDescription>
                    Select a pre-approved claim to analyze the community's needs
                    and receive relevant government scheme recommendations.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="claim-select">
                      Select an Approved Claim to Analyze
                    </Label>
                    <Select onValueChange={setSelectedClaimId}>
                      <SelectTrigger id="claim-select">
                        <SelectValue placeholder="Select a claim..." />
                      </SelectTrigger>
                      <SelectContent>
                        {claims.map((claim) => (
                          <SelectItem key={claim.id} value={claim.id}>
                            <span className="block max-w-lg whitespace-normal">
                              {claim.summary}
                            </span>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <Button onClick={handleGenerate} disabled={!selectedClaimId}>
                    Generate Recommendations
                  </Button>
                </CardContent>
              </Card>

              {recommendation && (
                <div className="space-y-4">
                  <h2 className="text-2xl font-semibold">
                    Recommended Schemes
                  </h2>
                  <Card>
                    <CardHeader>
                      <CardTitle>{recommendation.title}</CardTitle>
                      <CardDescription>
                        {recommendation.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="font-semibold">Reason for Recommendation:</p>
                      <p className="text-muted-foreground">
                        {recommendation.reason}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              )}
            </main>
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}

    