
'use client';

import { useState, useEffect } from 'react';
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
import en from '@/app/locales/en/common.json';
import hi from '@/app/locales/hi/common.json';
import or from '@/app/locales/or/common.json';

type Locale = 'en' | 'hi' | 'or';
type Translations = typeof en;

const translations: Record<Locale, Translations> = { en, hi, or };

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
    description: 'dispute_description_1',
  },
  {
    id: '#D002',
    type: 'Illegal Encroachment',
    complainant: 'Van Kalyan Samiti',
    date: '2025-09-27',
    status: 'New',
    description: 'dispute_description_2',
  },
  {
    id: '#D003',
    type: 'Data Correction',
    complainant: 'Gram Sabha, Kothagudem',
    date: '2025-09-26',
    status: 'New',
    description: 'dispute_description_3',
  },
  {
    id: '#D004',
    type: 'Illegal Encroachment',
    complainant: 'Tribal Youth Group, Gumti',
    date: '2025-09-25',
    status: 'New',
    description: 'dispute_description_4',
  },
  {
    id: '#D005',
    type: 'Claim Appeal',
    complainant: 'Lakshmi Bai',
    date: '2025-09-24',
    status: 'New',
    description: 'dispute_description_5',
  },
];

const getStatusBadge = (status: Dispute['status'], t: Translations) => {
  switch (status) {
    case 'New':
      return <Badge variant="destructive">{t.new}</Badge>;
    case 'In Process':
      return <Badge className="bg-blue-600">{t.in_process}</Badge>;
  }
};

export default function DisputeCenterPage() {
  const [disputes, setDisputes] = useState<Dispute[]>(initialDisputes);
  const [selectedDispute, setSelectedDispute] = useState<Dispute | null>(
    disputes[0]
  );
  
  const [lang, setLang] = useState<Locale>('en');
  const [t, setT] = useState<Translations>(translations.en);

  useEffect(() => {
    setT(translations[lang]);
  }, [lang]);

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
                <SidebarMenuButton href="/admin/claim-management">
                  <Map />
                  {t.claim_management}
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/admin/dispute-center" isActive>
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
            <header className="flex h-14 items-center justify-between gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6">
              <div className="flex items-center gap-4">
                <SidebarTrigger />
                <h1 className="text-xl font-semibold">{t.dispute_center}</h1>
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
            <main className="flex-1 overflow-hidden">
              <div className="grid h-full grid-cols-1 md:grid-cols-[40%_60%] lg:grid-cols-[30%_70%]">
                {/* Left Panel */}
                <div className="flex flex-col border-r">
                  <div className="p-4">
                    <h2 className="text-2xl font-bold tracking-tight">
                      {t.incoming_disputes}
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
                            <h3 className="font-semibold">{`${dispute.id} - ${t[dispute.type.toLowerCase().replace(/ /g, '_') as keyof Translations]}`}</h3>
                            {getStatusBadge(dispute.status, t)}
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
                          <CardTitle className="text-2xl">{`${selectedDispute.id} - ${t[selectedDispute.type.toLowerCase().replace(/ /g, '_') as keyof Translations]}`}</CardTitle>
                          <CardDescription>
                            {t.submitted_by} {selectedDispute.complainant} {t.on}{' '}
                            {selectedDispute.date}
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                          <div>
                            <h4 className="font-semibold">{t.full_description}</h4>
                            <p className="mt-2 text-muted-foreground">
                              {t[selectedDispute.description as keyof Translations]}
                            </p>
                          </div>
                          <div>
                            <h4 className="font-semibold">{t.attached_documents}</h4>
                            <Link
                              href="#"
                              className="mt-2 flex items-center gap-2 text-sm text-primary hover:underline"
                            >
                              <File className="size-4" />
                              {t.view_attached_files}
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
                            ? t.acknowledged
                            : t.acknowledge_and_mark_in_process}
                        </Button>
                      </div>
                    </>
                  ) : (
                    <div className="flex h-full items-center justify-center text-center">
                      <p className="text-lg text-muted-foreground">
                        {t.select_dispute_to_view}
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
