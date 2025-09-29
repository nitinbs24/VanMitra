
'use client';

import { useState, useMemo } from 'react';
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
  { year: 2020, deforestation: 0, alert: 'No significant changes detected. Forest cover is stable.' },
  { year: 2021, deforestation: 2, alert: 'Minor canopy thinning detected in the northeast quadrant.' },
  { year: 2022, deforestation: 5, alert: 'Small-scale clearing (5 Ha) detected. Potential for illegal logging.' },
  { year: 2023, deforestation: 12, alert: 'High Risk: Rapid deforestation detected. 12 Ha lost. Immediate verification required.' },
  { year: 2024, deforestation: 20, alert: 'Critical Alert: Extensive clearing (20 Ha) and signs of new road construction observed.' },
  { year: 2025, deforestation: 28, alert: 'Critical Alert: Forest loss continues. Evidence of settlement expansion.' },
];

export default function ForestWatchdogPage() {
  const [analysisMode, setAnalysisMode] = useState<AnalysisMode>('inactive');
  const [selectedClaim, setSelectedClaim] = useState<Claim | null>(null);
  const [year, setYear] = useState(2022);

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

  const alerts = [
    { id: '#A001', location: 'Sundargarh', severity: 'High', details: 'Rapid deforestation detected near claim #OD-SDG-045.' },
    { id: '#A002', location: 'Khammam', severity: 'High', details: 'Unauthorized construction activity inside a CFR zone.' },
    { id: '#A003', location: 'Dhalai', severity: 'Medium', details: 'Unusual nighttime activity detected via satellite.' },
  ];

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
                <SidebarMenuButton href="/admin/decision-support">
                  <FileText />
                  Decision Support System
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/admin/forest-watchdog" isActive>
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
                <h1 className="text-xl font-semibold">Forest Watchdog</h1>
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
            <main className="flex-1 overflow-hidden p-4 md:p-8">
              <div className="grid h-full grid-cols-1 gap-8 md:grid-cols-2">
                <div className="flex h-full flex-col gap-4">
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline text-3xl">AI-Powered Deforestation Monitoring</CardTitle>
                            <CardDescription>
                                {analysisMode === 'inactive' && 'Click "Start AI Analysis" to begin monitoring a claim area for environmental changes.'}
                                {analysisMode === 'select' && 'Select a claim polygon on the map to begin analysis.'}
                                {analysisMode === 'analyze' && `Analyzing claim area ${selectedClaim?.id}. Use the slider to view changes over time.`}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                             {analysisMode === 'inactive' ? (
                                <Button onClick={handleStartAnalysis}>
                                    <Search className="mr-2 h-4 w-4" /> Start AI Analysis
                                </Button>
                             ) : (
                                <Button onClick={handleExitAnalysis} variant="outline">
                                    Exit Analysis Mode
                                </Button>
                             )}
                        </CardContent>
                    </Card>
                    <div className="relative h-full min-h-[400px] w-full rounded-md bg-muted overflow-hidden">
                        <InteractiveMap selectedState="odisha" onPolygonClick={handlePolygonClick} isClickable={analysisMode === 'select'} showLayers={{ claims: true, farmlands: false, waterbodies: false, settlements: false }} />
                    </div>
                </div>
                <div className="flex h-full flex-col gap-4">
                  {analysisMode === 'analyze' && currentImage && currentAnalysis ? (
                     <Card className="flex-1 animate-in fade-in duration-500">
                        <CardHeader>
                            <CardTitle>Time-Lapse Analysis: Claim {selectedClaim?.id}</CardTitle>
                            <CardDescription>Status: {selectedClaim?.status}</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="relative aspect-[3/2] w-full overflow-hidden rounded-md">
                                <Image src={currentImage.imageUrl} alt={`Deforestation in ${year}`} fill className="object-cover" data-ai-hint={currentImage.imageHint} />
                            </div>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <label htmlFor="year-slider" className="font-medium">Year: {year}</label>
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
                                     <CardTitle className="text-lg text-destructive">AI Alert</CardTitle>
                                 </CardHeader>
                                 <CardContent>
                                     <p><strong>Deforestation Detected:</strong> {currentAnalysis.deforestation} Ha</p>
                                     <p className="text-sm text-destructive">{currentAnalysis.alert}</p>
                                 </CardContent>
                             </Card>
                        </CardContent>
                     </Card>
                  ) : (
                     <Card className="flex-1">
                        <CardHeader>
                            <div className="flex items-center gap-2">
                               <Bell />
                               <CardTitle>Alerts Overview</CardTitle>
                            </div>
                            <CardDescription>High-priority alerts from monitored zones.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                             {alerts.map(alert => (
                                 <Alert key={alert.id} variant={alert.severity === 'High' ? 'destructive' : 'default'}>
                                     <AlertTriangle className="h-4 w-4" />
                                     <AlertTitle>{alert.severity} Risk: {alert.location}</AlertTitle>
                                     <AlertDescription>{alert.details}</AlertDescription>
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

    