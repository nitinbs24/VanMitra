
'use client';

import { useState } from 'react';
import {
  AlertTriangle,
  FileText,
  Gavel,
  Globe,
  Home,
  Map,
  File,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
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
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

type Dispute = {
  id: string;
  type: 'Claim Appeal' | 'Illegal Encroachment' | 'Data Correction';
  complainant: string;
  date: string;
  status: 'New' | 'In Process';
  description: string;
};

const initialDisputes: Dispute[] = [
  {
    id: '#D001',
    type: 'Claim Appeal',
    complainant: 'Shankar Singh',
    date: '2025-09-28',
    status: 'New',
    description:
      "My claim (#FRA005) was rejected. The AI score was low, but I have additional historical documents that were not considered. I request a manual re-evaluation of my family's ancestral land rights.",
  },
  {
    id: '#D002',
    type: 'Illegal Encroachment',
    complainant: 'Van Kalyan Samiti',
    date: '2025-09-27',
    status: 'New',
    description:
      'We are reporting unauthorized clearing of forest land for construction approximately 2km north of our designated community forest area in Dhalai. This activity started last week and is causing significant damage.',
  },
  {
    id: '#D003',
    type: 'Data Correction',
    complainant: 'Gram Sabha, Kothagudem',
    date: '2025-09-26',
    status: 'New',
    description:
      'Our approved claim (#FRA004) has an error in the official record. The total area is listed as 150 hectares, but the surveyed and agreed-upon area is 155 hectares. We have attached the survey documents for correction.',
  },
  {
    id: '#D004',
    type: 'Illegal Encroachment',
    complainant: 'Tribal Youth Group, Gumti',
    date: '2025-09-25',
    status: 'New',
    description:
      'For the past month, we have witnessed illegal sand mining from the riverbed that flows through our community forest. This is destroying the river ecosystem. We request immediate intervention.',
  },
  {
    id: '#D005',
    type: 'Claim Appeal',
    complainant: 'Lakshmi Bai',
    date: '2025-09-24',
    status: 'New',
    description:
      'My IFR claim (#FRA007) is still pending with a moderate confidence score. It has been several months. I would like to know the reason for the delay and if any further information is required from my side.',
  },
];

const getStatusBadge = (status: Dispute['status']) => {
  switch (status) {
    case 'New':
      return <Badge variant="destructive">New</Badge>;
    case 'In Process':
      return <Badge className="bg-blue-600">In Process</Badge>;
  }
};

export default function DisputeCenterPage() {
  const [disputes, setDisputes] = useState<Dispute[]>(initialDisputes);
  const [selectedDispute, setSelectedDispute] = useState<Dispute | null>(
    disputes[0]
  );

  const handleSelectDispute = (dispute: Dispute) => {
    setSelectedDispute(dispute);
  };

  const handleAcknowledge = () => {
    if (!selectedDispute) return;

    setDisputes((prevDisputes) =>
      prevDisputes.map((d) =>
        d.id === selectedDispute.id ? { ...d, status: 'In Process' } : d
      )
    );

    setSelectedDispute((prevSelected) =>
      prevSelected ? { ...prevSelected, status: 'In Process' } : null
    );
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
                <SidebarMenuButton href="/admin/claim-management">
                  <Map />
                  Claim Management
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/admin/dispute-center" isActive>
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
                <h1 className="text-xl font-semibold">Dispute Center</h1>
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
            <main className="flex-1 overflow-hidden">
              <div className="grid h-full grid-cols-1 md:grid-cols-[35%_65%]">
                {/* Left Panel */}
                <div className="flex flex-col border-r">
                  <div className="p-4">
                    <h2 className="text-2xl font-bold tracking-tight">
                      Incoming Disputes
                    </h2>
                  </div>
                  <Separator />
                  <div className="overflow-y-auto">
                    <ul className="divide-y">
                      {disputes.map((dispute) => (
                        <li
                          key={dispute.id}
                          className={cn(
                            'cursor-pointer p-4 hover:bg-muted/50',
                            selectedDispute?.id === dispute.id && 'bg-muted'
                          )}
                          onClick={() => handleSelectDispute(dispute)}
                        >
                          <div className="flex items-center justify-between">
                            <h3 className="font-semibold">{`${dispute.id} - ${dispute.type}`}</h3>
                            {getStatusBadge(dispute.status)}
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {dispute.complainant}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {dispute.date}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right Panel */}
                <div className="flex flex-col p-6">
                  {selectedDispute ? (
                    <>
                      <Card className="flex-1">
                        <CardHeader>
                          <CardTitle className="text-2xl">{`${selectedDispute.id} - ${selectedDispute.type}`}</CardTitle>
                          <CardDescription>
                            Submitted by: {selectedDispute.complainant} on{' '}
                            {selectedDispute.date}
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                          <div>
                            <h4 className="font-semibold">Full Description</h4>
                            <p className="mt-2 text-muted-foreground">
                              {selectedDispute.description}
                            </p>
                          </div>
                          <div>
                            <h4 className="font-semibold">Attached Documents</h4>
                            <Link
                              href="#"
                              className="mt-2 flex items-center gap-2 text-sm text-primary hover:underline"
                            >
                              <File className="size-4" />
                              View Attached Files
                            </Link>
                          </div>
                        </CardContent>
                      </Card>
                      <div className="mt-6 flex justify-end">
                        <Button
                          onClick={handleAcknowledge}
                          disabled={selectedDispute.status === 'In Process'}
                        >
                          {selectedDispute.status === 'In Process'
                            ? 'Acknowledged'
                            : 'Acknowledge & Mark as In Process'}
                        </Button>
                      </div>
                    </>
                  ) : (
                    <div className="flex h-full items-center justify-center text-center">
                      <p className="text-lg text-muted-foreground">
                        Select a dispute from the left to view details.
                      </p>
                    </div>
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

    