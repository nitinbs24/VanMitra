
'use client';

import { useState, useMemo } from 'react';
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
  { id: '#FRA001', claimant: 'Ramu Gond', location: 'Konda Gaon, Bastar, MP', submittedDate: '2023-10-26', type: 'IFR', status: 'Pending', aiScore: 85, aiConfidence: 'High' },
  { id: '#FRA002', claimant: 'Adivasi Sangam', location: 'Jamuna Para, Sepahijala, TR', submittedDate: '2023-10-27', type: 'CFR', status: 'Pending', aiScore: 92, aiConfidence: 'High' },
  { id: '#FRA003', claimant: 'Meena Devi', location: 'Patthar Gadi, Koraput, OD', submittedDate: '2023-10-28', type: 'IFR', status: 'Pending', aiScore: 78, aiConfidence: 'Moderate' },
  { id: '#FRA004', claimant: 'Gram Sabha', location: 'Kothagudem, Khammam, TS', submittedDate: '2023-10-29', type: 'CFR', status: 'AI Verified', aiScore: 95, aiConfidence: 'High' },
  { id: '#FRA005', claimant: 'Shankar Singh', location: 'Barhi, Umaria, MP', submittedDate: '2023-10-30', type: 'IFR', status: 'Pending', aiScore: 45, aiConfidence: 'Low' },
  { id: '#FRA006', claimant: 'Van Kalyan Samiti', location: 'Dhalai, Dhalai, TR', submittedDate: '2023-10-31', type: 'CFR', status: 'AI Verified', aiScore: 89, aiConfidence: 'High' },
  { id: '#FRA007', claimant: 'Lakshmi Bai', location: 'Malkangiri, Malkangiri, OD', submittedDate: '2023-11-01', type: 'IFR', status: 'Pending', aiScore: 62, aiConfidence: 'Moderate' },
  { id: '#FRA008', claimant: 'P. Rajanna', location: 'Bhadradri, Kothagudem, TS', submittedDate: '2023-11-02', type: 'IFR', status: 'Pending', aiScore: 70, aiConfidence: 'Moderate' },
  { id: '#FRA009', claimant: 'Forest Dwellers Org.', location: 'Mandla, Mandla, MP', submittedDate: '2023-11-03', type: 'CFR', status: 'AI Verified', aiScore: 98, aiConfidence: 'High' },
  { id: '#FRA010', claimant: 'Tribal Youth Group', location: 'Gumti, Gomati, TR', submittedDate: '2023-11-04', type: 'IFR', status: 'Pending', aiScore: 58, aiConfidence: 'Low' },
];

const getConfidenceBadge = (confidence: 'High' | 'Moderate' | 'Low') => {
  switch (confidence) {
    case 'High':
      return <Badge variant="default" className="bg-green-600">High</Badge>;
    case 'Moderate':
      return <Badge variant="secondary" className="bg-yellow-500">Moderate</Badge>;
    case 'Low':
      return <Badge variant="destructive">Low</Badge>;
  }
};

const getStatusBadge = (status: Claim['status']) => {
    switch (status) {
        case 'Pending':
            return <Badge variant="outline">Pending</Badge>;
        case 'AI Verified':
            return <Badge variant="default">AI Verified</Badge>;
        case 'Approved':
            return <Badge className="bg-green-600">Approved</Badge>;
        case 'Rejected':
            return <Badge variant="destructive">Rejected</Badge>;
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
      return 'AI analysis indicates strong historical evidence and geographical consistency. Minimal risk of dispute.';
    } else if (score >= 60) {
      return 'AI analysis suggests potential boundary conflicts or missing documentation. Manual review recommended.';
    } else {
      return 'AI analysis reveals significant discrepancies or high potential for conflict. High-priority manual review required.';
    }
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
                <SidebarMenuButton href="/admin/decision-support">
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
                <SidebarMenuButton href="/admin/claim-management" isActive>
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
                  Claim Management Portal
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
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                        <div>
                            <CardTitle className="font-headline text-3xl">
                                Claim Management Portal
                            </CardTitle>
                            <CardDescription>
                                Review, verify, and act on submitted Forest Rights Claims.
                            </CardDescription>
                        </div>
                        <div className="flex items-center gap-2">
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline">
                                        <Filter className="mr-2 h-4 w-4" />
                                        Status
                                        {activeStatusFilters.length > 0 && <Badge variant="secondary" className="ml-2">{activeStatusFilters.length}</Badge>}
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent>
                                    <DropdownMenuLabel>Filter by Status</DropdownMenuLabel>
                                    <DropdownMenuSeparator />
                                    {ALL_STATUSES.map(status => (
                                        <DropdownMenuCheckboxItem
                                            key={status}
                                            checked={statusFilters[status]}
                                            onCheckedChange={(checked) => setStatusFilters(prev => ({ ...prev, [status]: checked }))}
                                        >
                                            {status}
                                        </DropdownMenuCheckboxItem>
                                    ))}
                                </DropdownMenuContent>
                            </DropdownMenu>

                             <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline">
                                        <Filter className="mr-2 h-4 w-4" />
                                        AI Confidence
                                        {activeConfidenceFilters.length > 0 && <Badge variant="secondary" className="ml-2">{activeConfidenceFilters.length}</Badge>}
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent>
                                    <DropdownMenuLabel>Filter by AI Confidence</DropdownMenuLabel>
                                    <DropdownMenuSeparator />
                                    {ALL_CONFIDENCES.map(confidence => (
                                        <DropdownMenuCheckboxItem
                                            key={confidence}
                                            checked={confidenceFilters[confidence]}
                                            onCheckedChange={(checked) => setConfidenceFilters(prev => ({ ...prev, [confidence]: checked }))}
                                        >
                                            {confidence}
                                        </DropdownMenuCheckboxItem>
                                    ))}
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Claim ID</TableHead>
                        <TableHead>Claimant</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Submitted</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>AI Score</TableHead>
                        <TableHead>AI Confidence</TableHead>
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
                          <TableCell>{claim.type}</TableCell>
                          <TableCell>{getStatusBadge(claim.status)}</TableCell>
                          <TableCell>{claim.aiScore}%</TableCell>
                          <TableCell>
                            {getConfidenceBadge(claim.aiConfidence)}
                          </TableCell>
                        </TableRow>
                      ))}
                       {filteredClaims.length === 0 && (
                          <TableRow>
                            <TableCell colSpan={8} className="text-center">
                              No claims match the current filters.
                            </TableCell>
                          </TableRow>
                        )}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </main>
          </div>
        </SidebarInset>

        <Sheet open={!!selectedClaim} onOpenChange={(open) => !open && setSelectedClaim(null)}>
          <SheetContent className="sm:max-w-xl">
            {selectedClaim && (
              <>
                <SheetHeader>
                  <SheetTitle>Claim Details: {selectedClaim.id}</SheetTitle>
                  <SheetDescription>
                    Review the details and AI assessment before taking action.
                  </SheetDescription>
                </SheetHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-2 gap-2">
                        <div><strong>Claimant:</strong> {selectedClaim.claimant}</div>
                        <div><strong>Location:</strong> {selectedClaim.location}</div>
                        <div><strong>Submitted:</strong> {selectedClaim.submittedDate}</div>
                        <div><strong>Type:</strong> {selectedClaim.type}</div>
                        <div><strong>Status:</strong> {getStatusBadge(selectedClaim.status)}</div>
                    </div>
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">AI Assessment</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <div className="flex items-center gap-2">
                                <strong>AI Legitimacy Score:</strong>
                                <span>{selectedClaim.aiScore}%</span>
                                {getConfidenceBadge(selectedClaim.aiConfidence)}
                            </div>
                            <p className="text-sm text-muted-foreground">{getAIAssessmentText(selectedClaim.aiScore)}</p>
                        </CardContent>
                    </Card>
                    {isRejecting && (
                        <div className="space-y-2">
                            <Label htmlFor="rejection-reason">Reason for Rejection (Required if rejecting)</Label>
                            <Textarea id="rejection-reason" value={rejectionReason} onChange={(e) => setRejectionReason(e.target.value)} placeholder="Provide a detailed reason..." />
                        </div>
                    )}
                </div>
                <SheetFooter>
                    <div className='flex w-full justify-end space-x-2'>
                        <Button onClick={handleReject} variant="destructive">
                            <XCircle className="mr-2 h-4 w-4" />
                            {isRejecting ? 'Confirm Rejection' : 'Reject Claim'}
                        </Button>
                        <Button onClick={handleApprove} variant="default" className="bg-green-600 hover:bg-green-700">
                            <CheckCircle className="mr-2 h-4 w-4" />
                            Approve Claim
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
    

    