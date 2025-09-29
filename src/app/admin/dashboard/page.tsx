
'use client';

import { useMemo, useState } from 'react';
import { Activity, AlertTriangle, FileText, Gavel, Globe, Home, Map } from 'lucide-react';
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
  { activity: 'New dispute raised', state: 'odisha', location: 'Kalahandi', status: 'Pending', date: '2 days ago' },
  { activity: 'Claim #FRA-OD-012 verified', state: 'odisha', location: 'Mayurbhanj', status: 'Verified', date: '5 days ago' },
  { activity: 'Illegal mining alert', state: 'odisha', location: 'Sundargarh', status: 'High', date: '1 week ago' },

  // Madhya Pradesh
  { activity: 'Claim processed', state: 'madhya-pradesh', location: 'Mandla', status: 'Completed', date: '3 days ago' },
  { activity: 'Community claim submitted', state: 'madhya-pradesh', location: 'Bastar', status: 'Pending', date: '1 week ago' },
  { activity: 'Encroachment reported', state: 'madhya-pradesh', location: 'Sheopur', status: 'New', date: '2 weeks ago' },

  // Telangana
  { activity: 'Data correction appeal', state: 'telangana', location: 'Adilabad', status: 'Pending', date: '4 days ago' },
  { activity: 'High-priority alert', state: 'telangana', location: 'Khammam', status: 'High', date: '6 days ago' },
  { activity: 'Claim #FRA-TS-005 processed', state: 'telangana', location: 'Warangal', status: 'Completed', date: '10 days ago' },

  // Tripura
  { activity: 'High-priority alert', state: 'tripura', location: 'Dhalai', status: 'High', date: '1 day ago' },
  { activity: 'New CFR claim received', state: 'tripura', location: 'Gomati', status: 'New', date: '8 days ago' },
  { activity: 'Dispute resolved', state: 'tripura', location: 'Sepahijala', status: 'Completed', date: '15 days ago' },
];

const getActivityStatusBadge = (status: ActivityLog['status']) => {
  switch (status) {
    case 'Pending':
      return <Badge variant="outline">Pending</Badge>;
    case 'High':
      return <Badge variant="destructive">High</Badge>;
    case 'Completed':
      return <Badge>Completed</Badge>;
    case 'New':
      return <Badge variant="secondary">New</Badge>;
    case 'Verified':
        return <Badge className="bg-green-600">Verified</Badge>;
    default:
      return <Badge>{status}</Badge>;
  }
};


export default function AdminDashboard() {
  const [selectedState, setSelectedState] = useState<StateId>('odisha');

  const filteredActivities = useMemo(() => {
    return allActivities.filter(activity => activity.state === selectedState);
  }, [selectedState]);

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
                <SidebarMenuButton href="/admin/dashboard" isActive>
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
                <h1 className="text-xl font-semibold">Dashboard Overview</h1>
              </div>
              <div className="flex items-center gap-4">
                <p className="hidden text-sm text-muted-foreground md:block">Welcome, Admin</p>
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
              <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm font-medium">
                      Total Claims Processed
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">78</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm font-medium">
                      Active Watchdog Alerts
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">12</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm font-medium">
                      Area Under Monitoring
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">50,000 Ha</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm font-medium">
                      Pending Disputes
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">5</p>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>National FRA Claims Atlas</CardTitle>
                   <Tabs value={selectedState} onValueChange={(value) => setSelectedState(value as StateId)}>
                    <TabsList>
                      <TabsTrigger value="odisha">Odisha</TabsTrigger>
                      <TabsTrigger value="madhya-pradesh">Madhya Pradesh</TabsTrigger>
                      <TabsTrigger value="telangana">Telangana</TabsTrigger>
                      <TabsTrigger value="tripura">Tripura</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </CardHeader>
                <CardContent className="h-[500px] w-full">
                  <InteractiveMap selectedState={selectedState} />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                  <CardDescription>
                    Latest actions and alerts for the selected state.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Activity</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Date</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                     {filteredActivities.length > 0 ? (
                        filteredActivities.map((item, index) => (
                          <TableRow key={index}>
                            <TableCell className="font-medium">{item.activity}</TableCell>
                            <TableCell>{item.location}</TableCell>
                            <TableCell>{getActivityStatusBadge(item.status)}</TableCell>
                            <TableCell>{item.date}</TableCell>
                          </TableRow>
                        ))
                      ) : (
                        <TableRow>
                          <TableCell colSpan={4} className="text-center">
                            No recent activity for this state.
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
      </div>
    </SidebarProvider>
  );
}

    