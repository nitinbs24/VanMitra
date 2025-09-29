
'use client';

import React from 'react';
import {
  Home,
  Upload,
  Lightbulb,
  Flag,
  Binoculars,
  Check,
  Dot,
  FileText,
  AlertTriangle,
  Gift,
  CircleHelp,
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
import { cn } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';

export default function CommunityDashboard() {
  const userName = 'Shankar';
  
  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background">
        <Sidebar>
          <SidebarHeader>
            <div className="flex items-center gap-2">
              <VanMitraLogo className="size-8" />
              <h2 className="text-lg font-semibold">Community Portal</h2>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton href="/community/dashboard" isActive>
                  <Home />
                  Dashboard
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/community/upload-claim">
                  <Upload />
                  Upload Claim
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/community/decision-support">
                  <Lightbulb />
                  Decision Support
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/community/report-issue">
                  <Flag />
                  Report an Issue
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/community/forest-watchdog">
                  <Binoculars />
                  Forest Watchdog
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
            <Button variant="ghost" href="/">
              Logout
            </Button>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
          <div className="flex h-full flex-col">
            <header className="flex h-14 items-center justify-between gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6">
              <div className="flex items-center gap-4">
                <SidebarTrigger className="md:hidden" />
                <h1 className="text-xl font-semibold">
                  Welcome back, {userName}!
                </h1>
              </div>
            </header>
            <main className="flex-1 space-y-8 p-4 md:p-8">
              <div>
                <h1 className="text-3xl font-bold font-headline">Welcome back, {userName}!</h1>
                <p className="text-muted-foreground">Here is the latest status of your claims and helpful resources for your community.</p>
              </div>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm font-medium">My Active Claims</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold">2</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm font-medium">Current Claim Status</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold">Under Review</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm font-medium">Alerts in Your Area</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold">3</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm font-medium">Recommended Schemes</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold">4</p>
                  </CardContent>
                </Card>
              </div>
            </main>
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
