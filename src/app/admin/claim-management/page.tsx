
'use client';

import { useState, useMemo, useEffect } from 'react';
import {
  AlertTriangle,
  FileText,
  Gavel,
  Home,
  Map,
  CheckCircle,
  XCircle,
  Filter,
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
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
    DropdownMenuCheckboxItem,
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

type Claim = {
  id: string;
  claimant: string;
  location: string;
  submittedDate: string;
  type: 'IFR' | 'CFR';
  status: 'Pending' | 'AI Verified' | 'Approved' | 'Rejected';
  aiScore: number;
  aiConfidence: 'High' | 'Moderate' | 'Low';
};

const initialClaims: Claim[] = [
  { id: '#FRA-XX-51408', claimant: 'Ramu Gond', location: 'Konda Gaon, Bastar, Madhya Pradesh', submittedDate: '05-04-2025', type: 'IFR', status: 'Pending', aiScore: 75, aiConfidence: 'Moderate' },
  { id: '#FRA001', claimant: 'Ramu Gond', location: 'Konda Gaon, Bastar, MP', submittedDate: '26-10-2025', type: 'IFR', status: 'Pending', aiScore: 85, aiConfidence: 'High' },
  { id: '#FRA002', claimant: 'Adivasi Sangam', location: 'Jamuna Para, Sepahijala, TR', submittedDate: '27-10-2025', type: 'CFR', status: 'Pending', aiScore: 92, aiConfidence: 'High' },
  { id: '#FRA003', claimant: 'Meena Devi', location: 'Patthar Gadi, Koraput, OD', submittedDate: '28-10-2025', type: 'IFR', status: 'Pending', aiScore: 78, aiConfidence: 'Moderate' },
  { id: '#FRA004', claimant: 'Gram Sabha', location: 'Kothagudem, Khammam, TS', submittedDate: '29-10-2025', type: 'CFR', status: 'AI Verified', aiScore: 95, aiConfidence: 'High' },
  { id: '#FRA005', claimant: 'Shankar Singh', location: 'Barhi, Umaria, MP', submittedDate: '30-10-2025', type: 'IFR', status: 'Pending', aiScore: 45, aiConfidence: 'Low' },
  { id: '#FRA006', claimant: 'Van Kalyan Samiti', location: 'Dhalai, Dhalai, TR', submittedDate: '31-10-2025', type: 'CFR', status: 'AI Verified', aiScore: 89, aiConfidence: 'High' },
  { id: '#FRA007', claimant: 'Lakshmi Bai', location: 'Malkangiri, Malkangiri, OD', submittedDate: '01-11-2025', type: 'IFR', status: 'Pending', aiScore: 62, aiConfidence: 'Moderate' },
  { id: '#FRA008', claimant: 'P. Rajanna', location: 'Bhadradri, Kothagudem, TS', submittedDate: '02-11-2025', type: 'IFR', status: 'Pending', aiScore: 70, aiConfidence: 'Moderate' },
  { id: '#FRA009', claimant: 'Forest Dwellers Org.', location: 'Mandla, Mandla, MP', submittedDate: '03-11-2025', type: 'CFR', status: 'AI Verified', aiScore: 98, aiConfidence: 'High' },
  { id: '#FRA010', claimant: 'Tribal Youth Group', location: 'Gumti, Gomati, TR', submittedDate: '04-11-2025', type: 'IFR', status: 'Pending', aiScore: 58, aiConfidence: 'Low' },
];

const getConfidenceBadge = (confidence: 'High' | 'Moderate' | 'Low', t: Translations) => {
  switch (confidence) {
    case 'High':
      return <Badge variant="default" className="bg-green-600">{t.high}</Badge>;
    case 'Moderate':
      return <Badge variant="secondary" className="bg-yellow-500">{t.moderate}</Badge>;
    case 'Low':
      return <Badge variant="destructive">{t.low}</Badge>;
  }
};

const getStatusBadge = (status: Claim['status'], t: Translations) => {
    switch (status) {
        case 'Pending':
            return <Badge variant="outline">{t.pending}</Badge>;
        case 'AI Verified':
            return <Badge variant="default">{t.ai_verified}</Badge>;
        case 'Approved':
            return <Badge className="bg-green-600">{t.approved}</Badge>;
        case 'Rejected':
            return <Badge variant="destructive">{t.rejected}</Badge>;
    }
};

type StatusFilter = 'Pending' | 'AI Verified' | 'Approved' | 'Rejected';
const ALL_STATUSES: StatusFilter[] = ['Pending', 'AI Verified', 'Approved', 'Rejected'];

type ConfidenceFilter = 'High' | 'Moderate' | 'Low';
const ALL_CONFIDENCES: ConfidenceFilter[] = ['High', 'Moderate', 'Low'];


export default function ClaimManagementPage() {
  const [claims, setClaims] = useState<Claim[]>(initialClaims);
  const [selectedClaim, setSelectedClaim] = useState<Claim | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [isRejecting, setIsRejecting] = useState(false);
  
  const [lang, setLang] = useState<Locale>('en');
  const [t, setT] = useState<Translations>(translations.en);

  useEffect(() => {
    setT(translations[lang]);
  }, [lang]);

  const [statusFilters, setStatusFilters] = useState<Record<StatusFilter, boolean>>({
    'Pending': false,
    'AI Verified': false,
    'Approved': false,
    'Rejected': false,
  });

  const [confidenceFilters, setConfidenceFilters] = useState<Record<ConfidenceFilter, boolean>>({
      'High': false,
      'Moderate': false,
      'Low': false,
  });

  const activeStatusFilters = useMemo(() => ALL_STATUSES.filter(s => statusFilters[s]), [statusFilters]);
  const activeConfidenceFilters = useMemo(() => ALL_CONFIDENCES.filter(c => confidenceFilters[c]), [confidenceFilters]);


  const filteredClaims = useMemo(() => {
    return claims.filter(claim => {
      const statusMatch = activeStatusFilters.length === 0 || activeStatusFilters.includes(claim.status);
      const confidenceMatch = activeConfidenceFilters.length === 0 || activeConfidenceFilters.includes(claim.aiConfidence);
      return statusMatch && confidenceMatch;
    });
  }, [claims, activeStatusFilters, activeConfidenceFilters]);


  const handleClaimSelect = (claim: Claim) => {
    setSelectedClaim(claim);
    setIsRejecting(false);
    setRejectionReason('');
  };

  const handleApprove = () => {
    if (!selectedClaim) return;
    updateClaimStatus(selectedClaim.id, 'Approved');
    setSelectedClaim(null);
  };
  
  const handleReject = () => {
    if (!isRejecting) {
        setIsRejecting(true);
        return;
    }
    if (!selectedClaim || !rejectionReason) return;
    console.log(`Claim ${selectedClaim.id} rejected. Reason: ${rejectionReason}`);
    updateClaimStatus(selectedClaim.id, 'Rejected');
    setSelectedClaim(null);
    setIsRejecting(false);
    setRejectionReason('');
  };

  const updateClaimStatus = (claimId: string, status: Claim['status']) => {
    setClaims(
      claims.map((c) => (c.id === claimId ? { ...c, status } : c))
    );
  };

  const getAIAssessmentText = (score: number) => {
    if (score >= 80) {
      return t.ai_assessment_high_score;
    } else if (score >= 60) {
      return t.ai_assessment_moderate_score;
    } else {
      return t.ai_assessment_low_score;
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
                <SidebarMenuButton href="/admin/forest-watchdog">
                  <AlertTriangle />
                  {t.forest_watchdog}
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/admin/claim-management" isActive>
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
                  {t.claim_management_portal}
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
                    <DropdownMenuItem className="font-bold">{t.bengali}</DropdownMenuItem>
                    <DropdownMenuItem className="font-bold">{t.tamil}</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </header>
            <main className="flex-1 space-y-4 p-4 md:space-y-8 md:p-8">
              <Card>
                <CardHeader>
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                        <div>
                            <CardTitle className="font-headline text-2xl md:text-3xl">
                                {t.claim_management_portal}
                            </CardTitle>
                            <CardDescription>
                                {t.claim_management_description}
                            </CardDescription>
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline" className='w-full sm:w-auto'>
                                        <Filter className="mr-2 h-4 w-4" />
                                        {t.status}
                                        {activeStatusFilters.length > 0 && <Badge variant="secondary" className="ml-2">{activeStatusFilters.length}</Badge>}
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent>
                                    <DropdownMenuLabel>{t.filter_by_status}</DropdownMenuLabel>
                                    <DropdownMenuSeparator />
                                    {ALL_STATUSES.map(status => (
                                        <DropdownMenuCheckboxItem
                                            key={status}
                                            checked={statusFilters[status]}
                                            onCheckedChange={(checked) => setStatusFilters(prev => ({ ...prev, [status]: checked }))}
                                        >
                                            {t[status.toLowerCase() as keyof Translations]}
                                        </DropdownMenuCheckboxItem>
                                    ))}
                                </DropdownMenuContent>
                            </DropdownMenu>

                             <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline" className='w-full sm:w-auto'>
                                        <Filter className="mr-2 h-4 w-4" />
                                        {t.ai_confidence}
                                        {activeConfidenceFilters.length > 0 && <Badge variant="secondary" className="ml-2">{activeConfidenceFilters.length}</Badge>}
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent>
                                    <DropdownMenuLabel>{t.filter_by_ai_confidence}</DropdownMenuLabel>
                                    <DropdownMenuSeparator />
                                    {ALL_CONFIDENCES.map(confidence => (
                                        <DropdownMenuCheckboxItem
                                            key={confidence}
                                            checked={confidenceFilters[confidence]}
                                            onCheckedChange={(checked) => setConfidenceFilters(prev => ({ ...prev, [confidence]: checked }))}
                                        >
                                            {t[confidence.toLowerCase() as keyof Translations]}
                                        </DropdownMenuCheckboxItem>
                                    ))}
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>{t.claim_id}</TableHead>
                          <TableHead>{t.claimant}</TableHead>
                          <TableHead>{t.location}</TableHead>
                          <TableHead>{t.submitted}</TableHead>
                          <TableHead>{t.type}</TableHead>
                          <TableHead>{t.status}</TableHead>
                          <TableHead>{t.ai_score}</TableHead>
                          <TableHead>{t.ai_confidence}</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredClaims.map((claim) => (
                          <TableRow
                            key={claim.id}
                            onClick={() => handleClaimSelect(claim)}
                            className="cursor-pointer"
                          >
                            <TableCell>{claim.id}</TableCell>
                            <TableCell>{claim.claimant}</TableCell>
                            <TableCell>{claim.location}</TableCell>
                            <TableCell>{claim.submittedDate}</TableCell>
                            <TableCell>{t[claim.type.toLowerCase() as keyof Translations]}</TableCell>
                            <TableCell>{getStatusBadge(claim.status, t)}</TableCell>
                            <TableCell>{claim.aiScore}%</TableCell>
                            <TableCell>
                              {getConfidenceBadge(claim.aiConfidence, t)}
                            </TableCell>
                          </TableRow>
                        ))}
                         {filteredClaims.length === 0 && (
                            <TableRow>
                              <TableCell colSpan={8} className="text-center">
                                {t.no_claims_match_filters}
                              </TableCell>
                            </TableRow>
                          )}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </main>
          </div>
        </SidebarInset>

        <Sheet open={!!selectedClaim} onOpenChange={(open) => !open && setSelectedClaim(null)}>
          <SheetContent className="sm:max-w-lg overflow-y-auto">
            {selectedClaim && (
              <>
                <SheetHeader>
                  <SheetTitle>{t.claim_details}: {selectedClaim.id}</SheetTitle>
                  <SheetDescription>
                    {t.claim_details_description}
                  </SheetDescription>
                </SheetHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                        <div><strong>{t.claimant}:</strong> {selectedClaim.claimant}</div>
                        <div><strong>{t.location}:</strong> {selectedClaim.location}</div>
                        <div><strong>{t.submitted}:</strong> {selectedClaim.submittedDate}</div>
                        <div><strong>{t.type}:</strong> {t[selectedClaim.type.toLowerCase() as keyof Translations]}</div>
                        <div><strong>{t.status}:</strong> {getStatusBadge(selectedClaim.status, t)}</div>
                    </div>
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">{t.ai_assessment}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <div className="flex flex-wrap items-center gap-2">
                                <strong>{t.ai_legitimacy_score}:</strong>
                                <span>{selectedClaim.aiScore}%</span>
                                {getConfidenceBadge(selectedClaim.aiConfidence, t)}
                            </div>
                            <p className="text-sm text-muted-foreground">{getAIAssessmentText(selectedClaim.aiScore)}</p>
                        </CardContent>
                    </Card>
                    {isRejecting && (
                        <div className="space-y-2">
                            <Label htmlFor="rejection-reason">{t.rejection_reason_label}</Label>
                            <Textarea id="rejection-reason" value={rejectionReason} onChange={(e) => setRejectionReason(e.target.value)} placeholder={t.rejection_reason_placeholder} />
                        </div>
                    )}
                </div>
                <SheetFooter className="mt-auto">
                    <div className='flex w-full flex-col sm:flex-row-reverse gap-2'>
                        <Button onClick={handleApprove} variant="default" className="bg-green-600 hover:bg-green-700">
                            <CheckCircle className="mr-2 h-4 w-4" />
                            {t.approve_claim}
                        </Button>
                        <Button onClick={handleReject} variant="destructive">
                            <XCircle className="mr-2 h-4 w-4" />
                            {isRejecting ? t.confirm_rejection : t.reject_claim}
                        </Button>
                    </div>
                </SheetFooter>
              </>
            )}
          </SheetContent>
        </Sheet>
      </div>
    </SidebarProvider>
  );
}

    
    

    
