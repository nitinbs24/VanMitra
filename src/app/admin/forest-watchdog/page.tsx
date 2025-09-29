
'use client';

import { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import {
  AlertTriangle,
  FileText,
  Gavel,
  Globe,
  Home,
  Map,
  Search,
  Bell,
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
import { InteractiveMap } from '@/components/admin/interactive-map';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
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

type AnalysisMode = 'inactive' | 'select' | 'analyze';
type Claim = { id: string; status: string };

const deforestationImages = {
  2020: PlaceHolderImages.find((img) => img.id === 'deforestation-2020'),
  2021: PlaceHolderImages.find((img) => img.id === 'deforestation-2021'),
  2022: PlaceHolderImages.find((img) => img.id === 'deforestation-2022'),
  2023: PlaceHolderImages.find((img) => img.id === 'deforestation-2023'),
  2024: PlaceHolderImages.find((img) => img.id === 'deforestation-2024'),
  2025: PlaceHolderImages.find((img) => img.id === 'deforestation-2025'),
};

const analysisData = [
  { year: 2020, deforestation: 0, alert: 'alert_2020' },
  { year: 2021, deforestation: 2, alert: 'alert_2021' },
  { year: 2022, deforestation: 5, alert: 'alert_2022' },
  { year: 2023, deforestation: 12, alert: 'alert_2023' },
  { year: 2024, deforestation: 20, alert: 'alert_2024' },
  { year: 2025, deforestation: 28, alert: 'alert_2025' },
];

const alertsData = [
    { id: '#A001', location: 'Sundargarh', severity: 'High', details: 'alert_details_A001' },
    { id: '#A002', location: 'Khammam', severity: 'High', details: 'alert_details_A002' },
    { id: '#A003', location: 'Dhalai', severity: 'Medium', details: 'alert_details_A003' },
];

export default function ForestWatchdogPage() {
  const [analysisMode, setAnalysisMode] = useState<AnalysisMode>('inactive');
  const [selectedClaim, setSelectedClaim] = useState<Claim | null>(null);
  const [year, setYear] = useState(2022);
  
  const [lang, setLang] = useState<Locale>('en');
  const [t, setT] = useState<Translations>(translations.en);

  useEffect(() => {
    setT(translations[lang]);
  }, [lang]);

  const currentImage = useMemo(() => deforestationImages[year as keyof typeof deforestationImages], [year]);
  const currentAnalysis = useMemo(() => analysisData.find(d => d.year === year), [year]);

  const handlePolygonClick = (claim: Claim) => {
    if (analysisMode === 'select') {
      setSelectedClaim(claim);
      setAnalysisMode('analyze');
    }
  };

  const handleStartAnalysis = () => {
    setAnalysisMode('select');
    setSelectedClaim(null);
  };
  
  const handleExitAnalysis = () => {
    setAnalysisMode('inactive');
    setSelectedClaim(null);
  };
  
  const getAnalysisDescription = () => {
    if (analysisMode === 'inactive') return t.watchdog_description_inactive;
    if (analysisMode === 'select') return t.watchdog_description_select;
    if (analysisMode === 'analyze' && selectedClaim) return `${t.watchdog_description_analyzing} ${selectedClaim.id}. ${t.watchdog_description_slider}`;
    return '';
  }
  
  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'High': return <Badge variant='destructive'>{t.high_risk}</Badge>;
      case 'Medium': return <Badge variant='default'>{t.medium_risk}</Badge>;
      default: return <Badge variant='secondary'>{severity}</Badge>;
    }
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
                <SidebarMenuButton href="/admin/decision-support">
                  <FileText />
                  {t.decision_support_system}
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/admin/forest-watchdog" isActive>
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
                <h1 className="text-lg font-semibold md:text-xl">{t.forest_watchdog}</h1>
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
            <main className="flex-1 overflow-auto p-4 md:p-8">
              <div className="grid h-full grid-cols-1 gap-4 md:grid-cols-3 md:gap-8">
                <div className="md:col-span-2 flex h-full min-h-[500px] flex-col gap-4">
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline text-2xl md:text-3xl">{t.ai_deforestation_monitoring}</CardTitle>
                            <CardDescription>
                                {getAnalysisDescription()}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                             {analysisMode === 'inactive' ? (
                                <Button onClick={handleStartAnalysis}>
                                    <Search className="mr-2 h-4 w-4" /> {t.start_ai_analysis}
                                </Button>
                             ) : (
                                <Button onClick={handleExitAnalysis} variant="outline">
                                    {t.exit_analysis_mode}
                                </Button>
                             )}
                        </CardContent>
                    </Card>
                    <div className="relative h-full min-h-[400px] w-full flex-1 rounded-md bg-muted overflow-hidden">
                        <InteractiveMap selectedState="odisha" onPolygonClick={handlePolygonClick} isClickable={analysisMode === 'select'} showLayers={{ claims: true, farmlands: false, waterbodies: false, settlements: false }} />
                    </div>
                </div>
                <div className="md:col-span-1 flex h-full flex-col gap-4">
                  {analysisMode === 'analyze' && currentImage && currentAnalysis ? (
                     <Card className="flex-1 animate-in fade-in duration-500">
                        <CardHeader>
                            <CardTitle>{t.timelapse_analysis}: {t.claim} {selectedClaim?.id}</CardTitle>
                            <CardDescription>{t.status}: {selectedClaim?.status}</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="relative aspect-video w-full overflow-hidden rounded-md">
                                <Image src={currentImage.imageUrl} alt={`${t.deforestation_in} ${year}`} fill className="object-cover" data-ai-hint={currentImage.imageHint} />
                            </div>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <label htmlFor="year-slider" className="font-medium">{t.year}: {year}</label>
                                </div>
                                <Slider
                                    id="year-slider"
                                    min={2020}
                                    max={2025}
                                    step={1}
                                    value={[year]}
                                    onValueChange={(value) => setYear(value[0])}
                                />
                            </div>
                             <Card className="bg-destructive/10 border-destructive/50">
                                 <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
                                     <AlertTriangle className="h-6 w-6 text-destructive" />
                                     <CardTitle className="text-lg text-destructive">{t.ai_alert}</CardTitle>
                                 </CardHeader>
                                 <CardContent>
                                     <p><strong>{t.deforestation_detected}:</strong> {currentAnalysis.deforestation} Ha</p>
                                     <p className="text-sm text-destructive">{t[currentAnalysis.alert as keyof Translations]}</p>
                                 </CardContent>
                             </Card>
                        </CardContent>
                     </Card>
                  ) : (
                     <Card className="flex-1">
                        <CardHeader>
                            <div className="flex items-center gap-2">
                               <Bell />
                               <CardTitle>{t.alerts_overview}</CardTitle>
                            </div>
                            <CardDescription>{t.high_priority_alerts_desc}</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                             {alertsData.map(alert => (
                                 <Alert key={alert.id} variant={alert.severity === 'High' ? 'destructive' : 'default'}>
                                     <AlertTriangle className="h-4 w-4" />
                                     <AlertTitle>{getSeverityBadge(alert.severity)}: {alert.location}</AlertTitle>
                                     <AlertDescription>{t[alert.details as keyof Translations]}</AlertDescription>
                                 </Alert>
                             ))}
                        </CardContent>
                     </Card>
                  )}
                </div>
              </div>
            </main>
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}

    
