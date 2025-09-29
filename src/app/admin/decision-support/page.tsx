
'use client';

import { useState, useEffect } from 'react';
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
import en from '@/app/locales/en/common.json';
import hi from '@/app/locales/hi/common.json';
import or from '@/app/locales/or/common.json';

type Locale = 'en' | 'hi' | 'or';
type Translations = typeof en;

const translations: Record<Locale, Translations> = { en, hi, or };


const claims = [
  {
    id: 'claim-1024',
    summary:
      'claim_summary_1024',
    recommendation: {
      title: 'mgnrega',
      description:
        'mgnrega_description',
      reason:
        "mgnrega_reason",
    },
  },
  {
    id: 'claim-2351',
    summary:
      'claim_summary_2351',
    recommendation: {
      title: 'pm_jay',
      description:
        'pm_jay_description',
      reason:
        'pm_jay_reason',
    },
  },
  {
    id: 'claim-4112',
    summary:
      'claim_summary_4112',
    recommendation: {
      title: 'jal_jeevan_mission',
      description:
        'jal_jeevan_mission_description',
      reason:
        "jal_jeevan_mission_reason",
    },
  },
];

type Recommendation = (typeof claims)[number]['recommendation'] | null;

export default function DecisionSupportPage() {
  const [selectedClaimId, setSelectedClaimId] = useState<string | null>(null);
  const [recommendation, setRecommendation] = useState<Recommendation>(null);
  
  const [lang, setLang] = useState<Locale>('en');
  const [t, setT] = useState<Translations>(translations.en);

  useEffect(() => {
    setT(translations[lang]);
  }, [lang]);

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
              <h2 className="text-lg font-semibold">{t.van_mitra_admin}</h2>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton href="/admin/dashboard">
                  <Home />
                  {t.dashboard}
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/admin/decision-support" isActive>
                  <FileText />
                  {t.decision_support_system}
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/admin/forest-watchdog">
                  <AlertTriangle />
                  {t.forest_watchdog}
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/admin/claim-management">
                  <Map />
                  {t.claim_management}
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/admin/dispute-center">
                  <Gavel />
                  {t.dispute_center}
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter className="items-center">
            <Button variant="ghost" href="/">{t.logout}</Button>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
          <div className="flex h-full flex-col">
            <header className="flex h-14 shrink-0 items-center justify-between gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6">
              <div className="flex items-center gap-4">
                <SidebarTrigger />
                <h1 className="text-lg font-semibold md:text-xl">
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
                    <DropdownMenuLabel className="font-bold">{t.language}</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onSelect={() => setLang('en')} className="font-bold">{t.english}</DropdownMenuItem>
                    <DropdownMenuItem onSelect={() => setLang('hi')} className="font-bold">{t.hindi}</DropdownMenuItem>
                    <DropdownMenuItem onSelect={() => setLang('or')} className="font-bold">{t.odia}</DropdownMenuItem>
                    <DropdownMenuItem disabled className="font-bold">{t.bengali}</DropdownMenuItem>
                    <DropdownMenuItem disabled className="font-bold">{t.tamil}</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </header>
            <main className="flex-1 space-y-4 p-4 md:space-y-8 md:p-8">
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline text-2xl md:text-3xl">
                    {t.scheme_recommendation_engine}
                  </CardTitle>
                  <CardDescription>
                    {t.scheme_recommendation_description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="claim-select">
                      {t.select_approved_claim}
                    </Label>
                    <Select onValueChange={setSelectedClaimId}>
                      <SelectTrigger id="claim-select">
                        <SelectValue placeholder={t.select_claim_placeholder} />
                      </SelectTrigger>
                      <SelectContent>
                        {claims.map((claim) => (
                          <SelectItem key={claim.id} value={claim.id}>
                            <span className="block max-w-lg whitespace-normal">
                              {t[claim.summary as keyof Translations]}
                            </span>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <Button onClick={handleGenerate} disabled={!selectedClaimId}>
                    {t.generate_recommendations}
                  </Button>
                </CardContent>
              </Card>

              {recommendation && (
                <div className="space-y-4">
                  <h2 className="text-xl font-semibold md:text-2xl">
                    {t.recommended_schemes}
                  </h2>
                  <Card>
                    <CardHeader>
                      <CardTitle>{t[recommendation.title as keyof Translations]}</CardTitle>
                      <CardDescription>
                        {t[recommendation.description as keyof Translations]}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="font-semibold">{t.reason_for_recommendation}:</p>
                      <p className="text-muted-foreground">
                        {t[recommendation.reason as keyof Translations]}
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

    
