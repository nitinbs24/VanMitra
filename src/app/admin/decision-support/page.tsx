
'use client';

import { useState, useEffect } from 'react';
import {
  AlertTriangle,
  FileText,
  Gavel,
  Globe,
  Home,
  Map,
  Users,
  AreaChart,
  Target,
  IndianRupee,
  Briefcase,
  Calendar,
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import en from '@/app/locales/en/common.json';
import hi from '@/app/locales/hi/common.json';
import or from '@/app/locales/or/common.json';

type Locale = 'en' | 'hi' | 'or';
type Translations = typeof en;

const translations: Record<Locale, Translations> = { en, hi, or };

const claims = [
  {
    id: 'claim-1024',
    claimant: 'Shri Somaru Mandavi',
    location: 'Jagdalpur, Bastar',
    summary: 'claim_summary_1024',
    landArea: '4.2 hectares',
    familySize: 6,
    annualIncome: '₹1,20,000',
    primaryAssets: {
      agri: '2.8 ha',
      forest: '1.4 ha',
      water: '1 pond',
    },
    recommendations: [
      {
        title: 'PM-KISAN (Kisan Samman Nidhi)',
        ministry: 'Ministry of Agriculture',
        description: 'Direct income support to small and marginal farmers.',
        match: 95,
        benefit: '₹6,000/year',
      },
      {
        title: 'mgnrega',
        description: 'mgnrega_description',
        reason: 'mgnrega_reason',
        match: 85,
        benefit: '100 days of work',
      },
    ],
  },
  {
    id: 'claim-2351',
    claimant: 'Smt. Budhni Majhi',
    location: 'Sepahijala, Tripura',
    summary: 'claim_summary_2351',
    landArea: '1.5 hectares',
    familySize: 4,
    annualIncome: '₹80,000',
    primaryAssets: {
      agri: '1.0 ha',
      forest: '0.5 ha',
      water: 'None',
    },
    recommendations: [
      {
        title: 'pm_jay',
        description: 'pm_jay_description',
        reason: 'pm_jay_reason',
        match: 98,
        benefit: 'Up to ₹5 Lakh/family',
      },
    ],
  },
  {
    id: 'claim-4112',
    claimant: 'Gram Sabha, Kothagudem',
    location: 'Kothagudem, Telangana',
    summary: 'claim_summary_4112',
    landArea: '155 hectares (CFR)',
    familySize: 120,
    annualIncome: 'N/A (Community)',
    primaryAssets: {
      agri: '40 ha',
      forest: '110 ha',
      water: 'Community Well',
    },
    recommendations: [
      {
        title: 'jal_jeevan_mission',
        description: 'jal_jeevan_mission_description',
        reason: 'jal_jeevan_mission_reason',
        match: 92,
        benefit: 'Tap water connection',
      },
      {
        title: 'nrlm',
        description: 'Provides financial aid and training to Self-Help Groups (SHGs).',
        reason: 'The large forest area is ideal for collecting non-timber forest produce. NRLM can help form SHGs to process and sell these products.',
        match: 88,
        benefit: 'SHG Formation & Funding',
      },
    ],
  },
  {
    id: 'claim-3088',
    claimant: 'Van Kalyan Samiti',
    location: 'Dhalai, Tripura',
    summary: 'A community in a hilly, forested area, rich in bamboo.',
    landArea: '95 hectares (CFR)',
    familySize: 80,
    annualIncome: 'N/A (Community)',
    primaryAssets: {
      agri: '15 ha',
      forest: '80 ha (Bamboo)',
      water: 'Seasonal stream',
    },
    recommendations: [
      {
        title: 'nrlm',
        description: 'Provides financial aid and training to Self-Help Groups (SHGs).',
        reason: 'The region is rich in bamboo. NRLM can support the creation of a cooperative to create and sell bamboo crafts, generating sustainable income.',
        match: 96,
        benefit: 'SHG for Bamboo Crafts',
      },
    ],
  },
];

type ClaimData = (typeof claims)[number] | null;

export default function DecisionSupportPage() {
  const [selectedClaimId, setSelectedClaimId] = useState<string | null>(null);
  const [selectedClaim, setSelectedClaim] = useState<ClaimData>(null);

  const [lang, setLang] = useState<Locale>('en');
  const [t, setT] = useState<Translations>(translations.en);

  useEffect(() => {
    setT(translations[lang]);
  }, [lang]);

  const handleGenerate = () => {
    const claim = claims.find(c => c.id === selectedClaimId);
    setSelectedClaim(claim || null);
  };

  const getMatchBadge = (match: number) => {
    if (match > 90) {
      return <Badge className="bg-green-600">{match}% Match</Badge>;
    } else if (match > 80) {
      return <Badge className="bg-yellow-500">{match}% Match</Badge>;
    }
    return <Badge variant="secondary">{match}% Match</Badge>;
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
                    <DropdownMenuLabel className="font-bold">
                      {t.language}
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onSelect={() => setLang('en')}
                      className="font-bold"
                    >
                      {t.english}
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onSelect={() => setLang('hi')}
                      className="font-bold"
                    >
                      {t.hindi}
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onSelect={() => setLang('or')}
                      className="font-bold"
                    >
                      {t.odia}
                    </DropdownMenuItem>
                    <DropdownMenuItem className="font-bold">
                      {t.bengali}
                    </DropdownMenuItem>
                    <DropdownMenuItem className="font-bold">
                      {t.tamil}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </header>
            <main className="flex-1 space-y-4 p-4 md:space-y-8 md:p-8">
              <Card>
                <CardHeader>
                  <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-4">
                    <div>
                      <CardTitle className="font-headline text-2xl md:text-3xl">
                        AI-Powered Recommendations
                      </CardTitle>
                      <CardDescription>
                        Intelligent scheme matching and intervention
                        prioritization
                      </CardDescription>
                    </div>
                    <Button onClick={handleGenerate} disabled={!selectedClaimId}>
                      <Target className="mr-2" />
                      {t.generate_recommendations}
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2 max-w-lg">
                    <Label htmlFor="claim-select">
                      {t.select_approved_claim}
                    </Label>
                    <Select onValueChange={setSelectedClaimId}>
                      <SelectTrigger id="claim-select">
                        <SelectValue
                          placeholder={t.select_claim_placeholder}
                        />
                      </SelectTrigger>
                      <SelectContent>
                        {claims.map(claim => (
                          <SelectItem key={claim.id} value={claim.id}>
                            <span className="block max-w-lg whitespace-normal">
                              {claim.id} - {claim.claimant}, {claim.location}
                            </span>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              {selectedClaim && (
                <Tabs defaultValue="recommendations">
                  <TabsList>
                    <TabsTrigger value="recommendations">
                      Scheme Recommendations
                    </TabsTrigger>
                    <TabsTrigger value="priority">
                      Intervention Priority
                    </TabsTrigger>
                    <TabsTrigger value="analytics" disabled>
                      Predictive Analytics
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value="recommendations" className="space-y-4">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Users />
                          Current Beneficiary Profile
                        </CardTitle>
                        <CardDescription>
                          AI analysis based on land assets and socio-economic
                          profile
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-center">
                          <div className="p-4 rounded-lg bg-muted/50">
                            <p className="text-sm text-muted-foreground">
                              Claimant
                            </p>
                            <p className="text-lg font-semibold">
                              {selectedClaim.claimant}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {selectedClaim.location}
                            </p>
                          </div>
                          <div className="p-4 rounded-lg bg-muted/50">
                            <p className="text-sm text-muted-foreground">
                              Land Area
                            </p>
                            <p className="text-lg font-semibold">
                              {selectedClaim.landArea}
                            </p>
                          </div>
                          <div className="p-4 rounded-lg bg-muted/50">
                            <p className="text-sm text-muted-foreground">
                              Family Size
                            </p>
                            <p className="text-lg font-semibold">
                              {selectedClaim.familySize}
                            </p>
                          </div>
                          <div className="p-4 rounded-lg bg-muted/50">
                            <p className="text-sm text-muted-foreground">
                              Annual Income
                            </p>
                            <p className="text-lg font-semibold">
                              {selectedClaim.annualIncome}
                            </p>
                          </div>
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold mb-2">
                            Primary Assets:
                          </h4>
                          <div className="flex flex-wrap gap-4 text-sm">
                            <p>
                              <strong>Agricultural land:</strong>{' '}
                              {selectedClaim.primaryAssets.agri}
                            </p>
                            <p>
                              <strong>Forest land:</strong>{' '}
                              {selectedClaim.primaryAssets.forest}
                            </p>
                            <p>
                              <strong>Water body:</strong>{' '}
                              {selectedClaim.primaryAssets.water}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <IndianRupee />
                          Recommended Central Sector Schemes
                        </CardTitle>
                        <CardDescription>
                          AI-matched schemes based on eligibility criteria and
                          potential impact
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        {selectedClaim.recommendations.map(rec => (
                          <Card key={rec.title} className="bg-background">
                            <CardContent className="p-6 grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
                              <div className="md:col-span-3 space-y-2">
                                <CardTitle className="text-xl">
                                  {t[
                                    rec.title
                                      .toLowerCase()
                                      .replace(/\s/g, '_') as keyof Translations
                                  ] || rec.title}
                                </CardTitle>
                                <CardDescription>
                                  {t[
                                    rec.description
                                      .toLowerCase() as keyof Translations
                                  ] || rec.description}
                                </CardDescription>
                                {rec.reason && (
                                  <p className="text-sm text-muted-foreground pt-2">
                                    <strong>Reason:</strong>{' '}
                                    {t[
                                      rec.reason.toLowerCase() as keyof Translations
                                    ] || rec.reason}
                                  </p>
                                )}
                              </div>
                              <div className="flex flex-col items-start md:items-end gap-2 text-left md:text-right">
                                {getMatchBadge(rec.match)}
                                <p className="text-xl font-bold text-primary">
                                  {rec.benefit}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  Potential Benefit
                                </p>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </CardContent>
                    </Card>
                  </TabsContent>
                  <TabsContent value="priority" className="space-y-4">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Target /> Priority Interventions
                        </CardTitle>
                        <CardDescription>
                          AI-ranked interventions based on impact potential and
                          feasibility
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <Card className="bg-muted/30">
                          <CardHeader>
                            <div className="flex justify-between items-start">
                              <div>
                                <CardTitle className="flex items-center gap-2 text-xl">
                                  Borewell Installation Program{' '}
                                  <Badge variant="destructive">
                                    HIGH PRIORITY
                                  </Badge>
                                </CardTitle>
                                <CardDescription className="mt-2">
                                  Target Villages: Jagdalpur, Kondagaon,
                                  Narayanpur
                                </CardDescription>
                                <p className="text-sm mt-1">
                                  Water access for 450 households
                                </p>
                              </div>
                              <Button variant="outline">
                                Plan Intervention
                              </Button>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                              <div className="p-4 rounded-lg bg-background">
                                <IndianRupee className="mx-auto mb-2 h-6 w-6 text-primary" />
                                <p className="text-lg font-semibold">
                                  ₹15,00,000
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  Est. Cost
                                </p>
                              </div>
                              <div className="p-4 rounded-lg bg-background">
                                <Users className="mx-auto mb-2 h-6 w-6 text-primary" />
                                <p className="text-lg font-semibold">450</p>
                                <p className="text-xs text-muted-foreground">
                                  Beneficiaries
                                </p>
                              </div>
                              <div className="p-4 rounded-lg bg-background">
                                <Calendar className="mx-auto mb-2 h-6 w-6 text-primary" />
                                <p className="text-lg font-semibold">
                                  6 months
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  Timeline
                                </p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                        <Card className="bg-muted/30">
                          <CardHeader>
                            <div className="flex justify-between items-start">
                              <div>
                                <CardTitle className="flex items-center gap-2 text-xl">
                                  NTFP Processing Unit Setup{' '}
                                  <Badge variant="destructive">
                                    HIGH PRIORITY
                                  </Badge>
                                </CardTitle>
                                <CardDescription className="mt-2">
                                  Target Villages: Bastar, Dantewada
                                </CardDescription>
                                <p className="text-sm mt-1">
                                  Income increase by 40% for 200 families
                                </p>
                              </div>
                              <Button variant="outline">
                                Plan Intervention
                              </Button>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                              <div className="p-4 rounded-lg bg-background">
                                <IndianRupee className="mx-auto mb-2 h-6 w-6 text-primary" />
                                <p className="text-lg font-semibold">
                                  ₹25,00,000
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  Est. Cost
                                </p>
                              </div>
                              <div className="p-4 rounded-lg bg-background">
                                <Users className="mx-auto mb-2 h-6 w-6 text-primary" />
                                <p className="text-lg font-semibold">200</p>
                                <p className="text-xs text-muted-foreground">
                                  Beneficiaries
                                </p>
                              </div>
                              <div className="p-4 rounded-lg bg-background">
                                <Calendar className="mx-auto mb-2 h-6 w-6 text-primary" />
                                <p className="text-lg font-semibold">
                                  9 months
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  Timeline
                                </p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              )}
            </main>
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
