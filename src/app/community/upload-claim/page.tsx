
'use client';

import React, { useState } from 'react';
import {
  Home,
  Upload,
  Lightbulb,
  Flag,
  Binoculars,
  UploadCloud,
  CheckCircle,
  Circle,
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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function UploadClaimPage() {
  const [isFileUploaded, setIsFileUploaded] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      setIsFileUploaded(true);
    }
  };

  const handleSubmit = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    setIsSubmitted(true);
  };

  const progressSteps = ['Claim Submitted', 'Under Review', 'Verified'];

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
                <SidebarMenuButton href="/community/dashboard">
                  <Home />
                  Dashboard
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/community/upload-claim" isActive>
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
                <SidebarTrigger />
                <h1 className="text-xl font-semibold">Upload a New Claim</h1>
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
            <main className="flex flex-1 items-center justify-center p-4 md:p-8">
              <Card className="w-full max-w-4xl">
                <CardHeader>
                  <CardTitle className="font-headline text-3xl">
                    Submit a New Forest Rights Claim
                  </CardTitle>
                  <CardDescription>
                    Please upload your completed claim document, then review the
                    details before submitting.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {isSubmitted ? (
                    <div className="space-y-6 text-center animate-in fade-in duration-500">
                       <h2 className="text-2xl font-semibold">
                        Thank You! Your Claim Has Been Submitted.
                      </h2>
                       <div className="flex items-center justify-center gap-2 md:gap-4">
                          {progressSteps.map((step, index) => (
                            <React.Fragment key={step}>
                              <div className="flex flex-col items-center">
                                <div
                                  className={cn(
                                    'flex h-8 w-8 items-center justify-center rounded-full',
                                    index < 1
                                      ? 'bg-primary text-primary-foreground'
                                      : 'bg-muted text-muted-foreground'
                                  )}
                                >
                                  {index < 1 ? (
                                    <CheckCircle className="h-5 w-5" />
                                  ) : (
                                    <Circle className="h-5 w-5" />
                                  )}
                                </div>
                                <p className="mt-2 text-xs text-center">{step}</p>
                              </div>
                              {index < progressSteps.length - 1 && (
                                <div
                                  className={cn(
                                    'h-0.5 w-12 md:w-24',
                                    index < 0
                                      ? 'bg-primary'
                                      : 'bg-muted'
                                  )}
                                />
                              )}
                            </React.Fragment>
                          ))}
                       </div>
                       <p className="text-muted-foreground">
                        You can now track the progress of this application on your main dashboard. We will notify you if any further action is needed.
                       </p>
                    </div>
                  ) : (
                    <>
                      {/* Step 1 */}
                      <div className="space-y-4">
                        <h2 className="text-2xl font-semibold">
                          Step 1: Upload Your Claim Document
                        </h2>
                        <div className="flex w-full items-center justify-center">
                          <label
                            htmlFor="dropzone-file"
                            className="flex h-64 w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-input bg-background/50 hover:bg-muted"
                          >
                            <div className="flex flex-col items-center justify-center pb-6 pt-5">
                              <UploadCloud className="mb-4 h-8 w-8 text-muted-foreground" />
                              <p className="mb-2 text-sm text-muted-foreground">
                                <span className="font-semibold">
                                  Drag and drop your claim PDF here, or click to
                                  browse files
                                </span>
                              </p>
                              <p className="text-xs text-muted-foreground">
                                PDF (MAX. 10MB)
                              </p>
                            </div>
                            <input
                              id="dropzone-file"
                              type="file"
                              className="hidden"
                              accept=".pdf"
                              onChange={handleFileChange}
                            />
                          </label>
                        </div>
                      </div>

                      {/* Step 2 */}
                      {isFileUploaded && (
                        <div className="space-y-4 animate-in fade-in duration-500">
                          <h2 className="text-2xl font-semibold">
                            Step 2: Review and Confirm Your Details
                          </h2>
                          <p className="text-sm text-muted-foreground">
                            Our system attempts to read your PDF and auto-fill this
                            form. Please check all the details for accuracy and fill
                            in any empty fields.
                          </p>
                          <form className="grid grid-cols-1 gap-6 md:grid-cols-2">
                            <div className="space-y-2">
                              <Label htmlFor="claimant-name">
                                Claimant Name(s) or Community Name
                              </Label>
                              <Input
                                id="claimant-name"
                                placeholder="e.g., Ramu Gond or Van Suraksha Samiti"
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="father-name">
                                Father's / Husband's Name
                              </Label>
                              <Input
                                id="father-name"
                                placeholder="Only for individual claims"
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="claim-type">Claim Type</Label>
                              <Select>
                                <SelectTrigger id="claim-type">
                                  <SelectValue placeholder="Select claim type" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="ifr">
                                    Individual Forest Right (IFR)
                                  </SelectItem>
                                  <SelectItem value="cfr">
                                    Community Forest Right (CFR)
                                  </SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="village">Village</Label>
                              <Input id="village" placeholder="e.g., Konda Gaon" />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="district">District</Label>
                              <Input id="district" placeholder="e.g., Bastar" />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="state">State</Label>
                              <Input id="state" placeholder="e.g., Madhya Pradesh" />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="claim-area">
                                Claim Area (in Hectares)
                              </Label>
                              <Input
                                id="claim-area"
                                type="number"
                                placeholder="e.g., 2.5"
                              />
                            </div>
                            <div className="space-y-2 md:col-span-2">
                              <Label htmlFor="description">
                                Brief Description or List of Evidence Submitted
                              </Label>
                              <Textarea
                                id="description"
                                placeholder="e.g., Ancestral land used for cultivation for 3 generations. Documents submitted include voter ID, ration card, and a map drawn by the village elders."
                                rows={4}
                              />
                            </div>
                          </form>
                          <Button size="lg" className="w-full md:w-auto" onClick={handleSubmit}>
                            Submit Claim Application
                          </Button>
                        </div>
                      )}
                    </>
                  )}
                </CardContent>
              </Card>
            </main>
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}

    