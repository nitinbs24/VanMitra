
'use client';

import React from 'react';
import { useMemo, useState, useEffect } from 'react';
import { Home, Upload, Flag, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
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
import { mockClaims } from '@/data/mock-claims';
import { ClaimStatsCards } from '@/components/community/claim-stats-cards';
import { ClaimsDonutChart } from '@/components/community/claims-donut-chart';
import { ClaimCard } from '@/components/community/claim-card';
import { ClaimDetailsSheet } from '@/components/community/claim-details-sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Chatbot } from '@/components/community/chatbot';

import en from '@/app/locales/en/common.json';
import hi from '@/app/locales/hi/common.json';
import or from '@/app/locales/or/common.json';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type Locale = 'en' | 'hi' | 'or';
type Translations = typeof en;

const translations: Record<Locale, Translations> = { en, hi, or };

export default function CommunityDashboard() {
  const [selectedClaimId, setSelectedClaimId] = useState<string | null>(null);
  const [lang, setLang] = useState<Locale>('en');
  const [t, setT] = useState<Translations>(translations.en);

  useEffect(() => {
    setT(translations[lang]);
  }, [lang]);


  const stats = useMemo(() => {
    const approved = mockClaims.filter(
      (claim) => claim.status === 'Approved'
    ).length;
    const pending = mockClaims.filter(
      (claim) => claim.status === 'Pending'
    ).length;
    return {
      total: mockClaims.length,
      approved,
      pending,
    };
  }, []);

  const chartData = useMemo(() => {
    const statuses: Record<string, number> = {
      Approved: 0,
      Pending: 0,
      Rejected: 0,
    };
    mockClaims.forEach((claim) => {
      if (claim.status in statuses) {
        statuses[claim.status]++;
      }
    });

    return [
      { name: t.approved_claims, count: statuses.Approved, fill: 'hsl(var(--chart-1))' },
      { name: t.pending_claims, count: statuses.Pending, fill: 'hsl(var(--chart-2))' },
      { name: t.rejected_claims, count: statuses.Rejected, fill: 'hsl(var(--destructive))' },
    ];
  }, [t]);

  const selectedClaim = useMemo(
    () => mockClaims.find((claim) => claim.claimId === selectedClaimId),
    [selectedClaimId]
  );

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
                <SidebarMenuButton href="/community/dashboard" isActive>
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
                <SidebarMenuButton href="/community/report-issue">
                  <Flag />
                  {t.report_an_issue}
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
            <header className="flex h-14 shrink-0 items-center justify-between gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6">
              <div className="flex items-center gap-4">
                <SidebarTrigger />
                <h1 className="text-lg font-semibold md:text-xl">
                  {t.welcome_back}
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
                    <DropdownMenuItem onSelect={() => setLang('en')} className="font-bold">{t.bengali}</DropdownMenuItem>
                    <DropdownMenuItem onSelect={() => setLang('en')} className="font-bold">{t.tamil}</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </header>
            <main className="flex-1 space-y-4 overflow-auto p-4 md:space-y-8 md:p-8">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <ClaimStatsCards stats={stats} translations={t} />
              </div>
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-7 lg:gap-8">
                <div className="lg:col-span-2">
                   <ClaimsDonutChart data={chartData} translations={t} />
                </div>
                <div className="lg:col-span-5">
                  <Card className="h-full">
                    <CardHeader>
                      <CardTitle>{t.my_claims}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid gap-6 md:grid-cols-2">
                        {mockClaims.map((claim) => (
                          <ClaimCard
                            key={claim.claimId}
                            claim={claim}
                            onViewDetails={() => setSelectedClaimId(claim.claimId)}
                            translations={t}
                          />
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </main>
          </div>
        </SidebarInset>
        {selectedClaim && (
          <ClaimDetailsSheet
            claim={selectedClaim}
            isOpen={!!selectedClaimId}
            onOpenChange={() => setSelectedClaimId(null)}
            translations={t}
          />
        )}
        <Chatbot />
      </div>
    </SidebarProvider>
  );
}
