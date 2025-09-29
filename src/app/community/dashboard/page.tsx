
'use client';

import React from 'react';
import {
  Home,
  Upload,
  Lightbulb,
  Flag,
  Binoculars,
  ChevronRight,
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
import Link from 'next/link';

export default function CommunityDashboard() {
  const userName = 'Shankar Singh';
  const steps = ['Claim Submitted', 'Under Review', 'AI Verified', 'Approved'];
  const currentStep = 2; // "Under Review" is active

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
              <Card className="w-full">
                <CardHeader>
                  <CardTitle className="font-headline text-3xl">
                    Status of Your Claim (#FRA005)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {/* Stepper */}
                  <div className="flex items-center">
                    {steps.map((step, index) => (
                      <React.Fragment key={step}>
                        <div className="flex flex-col items-center">
                          <div
                            className={cn(
                              'flex h-10 w-10 items-center justify-center rounded-full border-2',
                              index < currentStep
                                ? 'border-green-500 bg-green-500 text-white'
                                : index === currentStep
                                ? 'border-primary bg-primary text-primary-foreground'
                                : 'border-border bg-muted text-muted-foreground'
                            )}
                          >
                            {index < currentStep ? '✓' : index + 1}
                          </div>
                          <p
                            className={cn(
                              'mt-2 text-center text-sm',
                              index <= currentStep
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
                              index < currentStep - 1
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

              <div className="space-y-4">
                <h2 className="text-2xl font-semibold">Helpful Analytics</h2>
                <div className="grid gap-4 md:grid-cols-3">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">
                        Community Benefits Unlocked
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-3xl font-bold text-primary">3</p>
                      <p className="text-sm text-muted-foreground">
                        Schemes Recommended
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">
                        Local Area Alerts
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-3xl font-bold text-primary">2</p>
                      <p className="text-sm text-muted-foreground">
                        New alerts this month
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">
                        Claims Approved in Your District
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-3xl font-bold text-primary">150+</p>
                      <p className="text-sm text-muted-foreground">
                        Claims like yours approved
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="text-2xl font-semibold">Quick Actions</h2>
                <div className="flex flex-col gap-4 sm:flex-row">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto"
                    asChild
                  >
                    <Link href="/community/report-issue">
                      Report a New Issue <ChevronRight className="ml-2" />
                    </Link>
                  </Button>
                  <Button size="lg" className="w-full sm:w-auto" asChild>
                    <Link href="/community/decision-support">
                      View Recommended Schemes{' '}
                      <ChevronRight className="ml-2" />
                    </Link>
                  </Button>
                </div>
              </div>
            </main>
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
