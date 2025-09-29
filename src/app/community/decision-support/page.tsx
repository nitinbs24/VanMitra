
'use client';

import { useState, useEffect } from 'react';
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
import en from '@/app/locales/en/common.json';
import hi from '@/app/locales/hi/common.json';
import or from '@/app/locales/or/common.json';

type Locale = 'en' | 'hi' | 'or';
type Translations = typeof en;

const translations: Record<Locale, Translations> = { en, hi, or };

const claims = [
  {
    id: 'A789',
    label: 'claim_label_a789',
  },
  {
    id: 'B456',
    label: 'claim_label_b456',
  },
];

const recommendations = {
  A789: [
    {
      title: 'jal_jeevan_and_mgnrega',
      improvement:
        'improvement_water_harvesting',
      reason:
        "reason_water_harvesting",
      icon: Droplet,
    },
  ],
  B456: [
    {
      title: 'nrlm',
      improvement:
        'improvement_bamboo_coop',
      reason:
        'reason_bamboo_coop',
      icon: Users,
    },
    {
      title: 'pm_jay',
      improvement: 'improvement_health_coverage',
      reason:
        'reason_health_coverage',
      icon: HeartPulse,
    },
  ],
};

type Recommendation = (typeof recommendations)['A789'][0];

export default function DecisionSupportPage() {
  const [selectedClaimId, setSelectedClaimId] = useState<keyof typeof recommendations | null>(null);
  const [results, setResults] = useState<Recommendation[]>([]);
  
  const [lang, setLang] = useState<Locale>('en');
  const [t, setT] = useState<Translations>(translations.en);

  useEffect(() => {
    setT(translations[lang]);
  }, [lang]);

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
              <h2 className="text-lg font-semibold">{t.community_portal}</h2>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton href="/community/dashboard">
                  <Home />
                  {t.dashboard}
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/community/upload-claim">
                  <Upload />
                  {t.upload_claim}
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/community/decision-support" isActive>
                  <Lightbulb />
                  {t.decision_support}
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/community/report-issue">
                  <Flag />
                  {t.report_an_issue}
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/community/forest-watchdog">
                  <Binoculars />
                  {t.forest_watchdog}
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
            <Button variant="ghost" href="/">
              {t.logout}
            </Button>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
          <div className="flex h-full flex-col">
            <header className="flex h-14 items-center justify-between gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6">
              <div className="flex items-center gap-4">
                <SidebarTrigger />
                <h1 className="text-xl font-semibold">
                  {t.decision_support_system}
                </h1>
              </div>
              <div className="flex items-center gap-2">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="icon">
                      <Globe className="h-4 w-4" />
                      <span className="sr-only">{t.select_language}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuLabel>{t.language}</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onSelect={() => setLang('en')}>{t.english}</DropdownMenuItem>
                    <DropdownMenuItem onSelect={() => setLang('hi')}>{t.hindi}</DropdownMenuItem>
                    <DropdownMenuItem onSelect={() => setLang('or')}>{t.odia}</DropdownMenuItem>
                    <DropdownMenuItem disabled>{t.bengali} ({t.disabled})</DropdownMenuItem>
                    <DropdownMenuItem disabled>{t.tamil} ({t.disabled})</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </header>
            <main className="flex-1 space-y-8 p-4 md:p-8">
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline text-3xl">
                    {t.unlock_potential}
                  </CardTitle>
                  <CardDescription>
                    {t.unlock_potential_description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="claim-select">
                      {t.select_your_approved_claim}
                    </Label>
                    <Select onValueChange={(value) => setSelectedClaimId(value as keyof typeof recommendations)}>
                      <SelectTrigger id="claim-select">
                        <SelectValue placeholder={t.select_claim_area_placeholder} />
                      </SelectTrigger>
                      <SelectContent>
                        {claims.map((claim) => (
                          <SelectItem key={claim.id} value={claim.id}>
                            {t[claim.label as keyof Translations]}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <Button onClick={handleFindSchemes} disabled={!selectedClaimId}>
                    {t.find_relevant_schemes}
                  </Button>
                </CardContent>
              </Card>

              {results.length > 0 && (
                <div className="space-y-4">
                  <h2 className="text-2xl font-bold tracking-tight">
                    {t.our_recommendations}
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
                                {t.recommended_yojna}
                              </p>
                              <CardTitle>{t[rec.title as keyof Translations]}</CardTitle>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="flex-1 space-y-4">
                           <div>
                              <p className="font-semibold">{t.improvement}:</p>
                              <p className="text-muted-foreground">{t[rec.improvement as keyof Translations]}</p>
                           </div>
                           <div>
                              <p className="font-semibold">{t.reason_for_recommendation}:</p>
                              <p className="text-muted-foreground">{t[rec.reason as keyof Translations]}</p>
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
