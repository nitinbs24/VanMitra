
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
  const steps = ['Claim Submitted', 'Under Review', 'AI Verified', 'Approved'];
  const currentStep = 2; // "Under Review" is active

  const recentActivity = [
    {
      icon: <AlertTriangle className="text-destructive" />,
      text: 'The Forest Watchdog flagged a potential issue 5km from your claim area.',
      time: '1 day ago',
    },
    {
      icon: <FileText className="text-blue-500" />,
      text: 'A new Community Forest Right claim was submitted from your district in Umaria.',
      time: '2 days ago',
    },
    {
      icon: <CircleHelp className="text-foreground" />,
      text: 'An official from the District Welfare office has been assigned to review your claim.',
      time: '4 days ago',
    },
    {
      icon: <Check className="text-green-500" />,
      text: "A 'Data Correction' dispute was successfully resolved for a neighboring village.",
      time: '1 week ago',
    },
  ];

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

              <Card className="w-full">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">
                    Your Claim Progress (#FRA005)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center">
                    {steps.map((step, index) => (
                      <React.Fragment key={step}>
                        <div className="flex flex-col items-center text-center">
                          <div
                            className={cn(
                              'flex h-12 w-12 items-center justify-center rounded-full border-2 text-xl',
                              index < currentStep -1
                                ? 'border-green-500 bg-green-500 text-white'
                                : index === currentStep - 1
                                ? 'border-primary bg-primary text-primary-foreground'
                                : 'border-border bg-muted text-muted-foreground'
                            )}
                          >
                            {index < currentStep - 1 ? <Check/> : index + 1}
                          </div>
                          <p
                            className={cn(
                              'mt-2 w-24 text-sm',
                              index <= currentStep - 1
                                ? 'font-semibold text-foreground'
                                : 'text-muted-foreground'
                            )}
                          >
                            {step}
                          </p>
                        </div>
                        {index < steps.length - 1 && (
                          <div
                            className={cn(
                              'h-1 flex-1',
                              index < currentStep - 2
                                ? 'bg-green-500'
                                : 'bg-border'
                            )}
                          />
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="font-headline text-2xl">Schemes Relevant to Your Claim</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                     <div className="flex items-start gap-4">
                        <Gift className="mt-1 h-5 w-5 shrink-0 text-primary"/>
                        <div>
                            <h4 className="font-semibold">MGNREGA</h4>
                            <p className="text-sm text-muted-foreground">Recommended based on your community's request for employment support.</p>
                        </div>
                     </div>
                     <div className="flex items-start gap-4">
                        <Gift className="mt-1 h-5 w-5 shrink-0 text-primary"/>
                        <div>
                            <h4 className="font-semibold">Jal Jeevan Mission</h4>
                            <p className="text-sm text-muted-foreground">Recommended to address water access issues noted in your claim.</p>
                        </div>
                     </div>
                      <div className="flex items-start gap-4">
                        <Gift className="mt-1 h-5 w-5 shrink-0 text-primary"/>
                        <div>
                            <h4 className="font-semibold">Pradhan Mantri Awas Yojana</h4>
                            <p className="text-sm text-muted-foreground">Potential housing support for your community.</p>
                        </div>
                     </div>
                  </CardContent>
                </Card>
                 <Card>
                  <CardHeader>
                    <CardTitle className="font-headline text-2xl">Recent Local Activity</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {recentActivity.map((activity, index) => (
                      <React.Fragment key={index}>
                        <div className="flex items-start gap-4">
                          <div className="h-8 w-8 shrink-0">{activity.icon}</div>
                           <div>
                              <p className="text-sm">{activity.text}</p>
                              <p className="text-xs text-muted-foreground">{activity.time}</p>
                           </div>
                        </div>
                        {index < recentActivity.length -1 && <Separator />}
                      </React.Fragment>
                    ))}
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
