
'use client';

import { useMemo, useState, useEffect } from 'react';
import { Activity, AlertTriangle, FileText, Gavel, Globe, Home, Map, Bell } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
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
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
  SidebarInset,
} from '@/components/ui/sidebar';
import Link from 'next/link';
import { VanMitraLogo } from '@/components/ui/logo';
import { Button } from '@/components/ui/button';
import { InteractiveMap } from '@/components/admin/interactive-map';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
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
import { cn } from '@/lib/utils';
import { ClaimsOverviewChart } from '@/components/admin/claims-overview-chart';

type Locale = 'en' | 'hi' | 'or';
type Translations = typeof en;

const translations: Record<Locale, Translations> = { en, hi, or };


type StateId = 'odisha' | 'madhya-pradesh' | 'telangana' | 'tripura';

type ActivityLog = {
  activity: string;
  state: StateId;
  location: string;
  status: 'Pending' | 'High' | 'Completed' | 'New' | 'Verified';
  date: string;
};

const allActivities: ActivityLog[] = [
  // Odisha
  { activity: 'new_dispute_raised', state: 'odisha', location: 'Kalahandi', status: 'Pending', date: '2 days ago' },
  { activity: 'claim_verified', state: 'odisha', location: 'Mayurbhanj', status: 'Verified', date: '5 days ago' },
  { activity: 'illegal_mining_alert', state: 'odisha', location: 'Sundargarh', status: 'High', date: '1 week ago' },

  // Madhya Pradesh
  { activity: 'claim_processed', state: 'madhya-pradesh', location: 'Mandla', status: 'Completed', date: '3 days ago' },
  { activity: 'community_claim_submitted', state: 'madhya-pradesh', location: 'Bastar', status: 'Pending', date: '1 week ago' },
  { activity: 'encroachment_reported', state: 'madhya-pradesh', location: 'Sheopur', status: 'New', date: '2 weeks ago' },

  // Telangana
  { activity: 'data_correction_appeal', state: 'telangana', location: 'Adilabad', status: 'Pending', date: '4 days ago' },
  { activity: 'high_priority_alert', state: 'telangana', location: 'Khammam', status: 'High', date: '6 days ago' },
  { activity: 'claim_processed', state: 'telangana', location: 'Warangal', status: 'Completed', date: '10 days ago' },

  // Tripura
  { activity: 'high_priority_alert', state: 'tripura', location: 'Dhalai', status: 'High', date: '1 day ago' },
  { activity: 'new_cfr_claim_received', state: 'tripura', location: 'Gomati', status: 'New', date: '8 days ago' },
  { activity: 'dispute_resolved', state: 'tripura', location: 'Sepahijala', status: 'Completed', date: '15 days ago' },
];

const getActivityStatusBadge = (status: ActivityLog['status'], t: Translations) => {
  switch (status) {
    case 'Pending':
      return <Badge variant="outline">{t.pending}</Badge>;
    case 'High':
      return <Badge variant="destructive">{t.high}</Badge>;
    case 'Completed':
      return <Badge>{t.completed}</Badge>;
    case 'New':
      return <Badge variant="secondary">{t.new}</Badge>;
    case 'Verified':
        return <Badge className="bg-green-600">{t.verified}</Badge>;
    default:
      return <Badge>{status}</Badge>;
  }
};


export default function AdminDashboard() {
  const [selectedState, setSelectedState] = useState<StateId>('odisha');
  const [lang, setLang] = useState<Locale>('en');
  const [t, setT] = useState<Translations>(translations.en);
  const [hasNotifications, setHasNotifications] = useState(true);

  useEffect(() => {
    setT(translations[lang]);
  }, [lang]);

  const filteredActivities = useMemo(() => {
    return allActivities.filter(activity => activity.state === selectedState);
  }, [selectedState]);
  
  const notifications = [
    { title: 'new_cfr_claim_received', location: 'Gomati, Tripura', time: '1h ago', read: false },
    { title: 'high_priority_alert', location: 'Dhalai, Tripura', time: '2h ago', read: false },
    { title: 'dispute_resolved', location: 'Sepahijala, Tripura', time: '1 day ago', read: true },
  ];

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
                <SidebarMenuButton href="/admin/dashboard" isActive>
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
                <h1 className="text-lg font-semibold md:text-xl">{t.dashboard_overview}</h1>
              </div>
              <div className="flex items-center gap-2 md:gap-4">
                <p className="hidden text-sm text-muted-foreground md:block">{t.welcome_admin}</p>
                <DropdownMenu onOpenChange={(open) => !open && setHasNotifications(false)}>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="icon" className="relative">
                      {hasNotifications && <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-red-500" />}
                      <Bell className="h-4 w-4" />
                      <span className="sr-only">{t.toggle_notifications}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>{t.notifications}</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {notifications.map((item, index) => (
                       <DropdownMenuItem key={index} className={cn(!item.read && "font-bold")}>
                        <div className='flex flex-col'>
                         <p>{t[item.title as keyof Translations]}</p>
                         <p className="text-xs text-muted-foreground">{item.location} - {item.time}</p>
                        </div>
                       </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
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
            <main className="flex-1 space-y-4 p-4 md:space-y-8 md:p-8">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm font-medium">
                      {t.total_claims_processed}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">78</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm font-medium">
                      {t.active_watchdog_alerts}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">12</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm font-medium">
                      {t.area_under_monitoring}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">50,000 Ha</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm font-medium">
                      {t.pending_disputes}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">5</p>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle>{t.national_fra_claims_atlas}</CardTitle>
                    <Tabs value={selectedState} onValueChange={(value) => setSelectedState(value as StateId)}>
                      <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4">
                        <TabsTrigger value="odisha">{t.odisha}</TabsTrigger>
                        <TabsTrigger value="madhya-pradesh">{t.madhya_pradesh}</TabsTrigger>
                        <TabsTrigger value="telangana">{t.telangana}</TabsTrigger>
                        <TabsTrigger value="tripura">{t.tripura}</TabsTrigger>
                      </TabsList>
                    </Tabs>
                  </CardHeader>
                  <CardContent className="h-[400px] w-full">
                    <InteractiveMap selectedState={selectedState} />
                  </CardContent>
                </Card>
                
                <div className="flex flex-col gap-4">
                  <ClaimsOverviewChart translations={t} />

                  <Card className="flex-1 flex flex-col">
                    <CardHeader>
                      <CardTitle>{t.recent_activity}</CardTitle>
                      <CardDescription>
                        {t.recent_activity_description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 overflow-y-auto">
                      <div className="overflow-x-auto">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>{t.activity}</TableHead>
                              <TableHead>{t.location}</TableHead>
                              <TableHead>{t.status}</TableHead>
                              <TableHead>{t.date}</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                          {filteredActivities.length > 0 ? (
                              filteredActivities.map((item, index) => (
                                <TableRow key={index}>
                                  <TableCell className="font-medium">{t[item.activity as keyof Translations]}</TableCell>
                                  <TableCell>{item.location}</TableCell>
                                  <TableCell>{getActivityStatusBadge(item.status, t)}</TableCell>
                                  <TableCell>{item.date}</TableCell>
                                </TableRow>
                              ))
                            ) : (
                              <TableRow>
                                <TableCell colSpan={4} className="text-center">
                                  {t.no_recent_activity}
                                </TableCell>
                              </TableRow>
                            )}
                          </TableBody>
                        </Table>
                      </div>
                    </CardContent>
                  </Card>
                </div>

              </div>
            </main>
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}

    