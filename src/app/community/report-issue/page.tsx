
'use client';

import { useState } from 'react';
import {
  Home,
  Upload,
  Lightbulb,
  Flag,
  Binoculars,
  UploadCloud,
  CheckCircle,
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

type IssueType = 'claim' | 'incident' | 'other' | '';

export default function ReportIssuePage() {
  const [issueType, setIssueType] = useState<IssueType>('');
  const [otherIssue, setOtherIssue] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setIsSubmitted(true);
  };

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
                <SidebarMenuButton href="/community/report-issue" isActive>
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
                <h1 className="text-xl font-semibold">Report an Issue</h1>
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
              <Card className="w-full max-w-2xl">
                <CardHeader>
                  <CardTitle className="font-headline text-3xl">
                    Report an Issue
                  </CardTitle>
                  <CardDescription>
                    Use this form to appeal a claim decision or report a local
                    incident like illegal encroachment.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {isSubmitted ? (
                    <div className="flex flex-col items-center justify-center gap-4 rounded-lg bg-background p-8 text-center animate-in fade-in duration-500">
                      <CheckCircle className="h-12 w-12 text-green-500" />
                      <h2 className="text-2xl font-semibold">Report Submitted</h2>
                      <p className="text-muted-foreground">
                        Thank you. Your report has been submitted and will be
                        reviewed by an administrator.
                      </p>
                      <Button onClick={() => setIsSubmitted(false)}>
                        Submit Another Report
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="space-y-2">
                        <Label htmlFor="issue-type">
                          What is the nature of your issue?
                        </Label>
                        <Select
                          onValueChange={(value) =>
                            setIssueType(value as IssueType)
                          }
                          value={issueType}
                        >
                          <SelectTrigger id="issue-type">
                            <SelectValue placeholder="Select an issue type..." />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="claim">
                              An issue with my submitted claim
                            </SelectItem>
                            <SelectItem value="incident">
                              A new incident in my local area (e.g., illegal
                              encroachment)
                            </SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {issueType === 'claim' && (
                        <div className="space-y-2 animate-in fade-in duration-300">
                          <Label htmlFor="claim-id">
                            Please enter your Claim ID (e.g., #FRA005)
                          </Label>
                          <Input id="claim-id" placeholder="#FRA005" />
                        </div>
                      )}

                      {issueType === 'incident' && (
                        <div className="space-y-2 animate-in fade-in duration-300">
                          <Label htmlFor="location">
                            Please describe the location of the incident
                          </Label>
                          <Input
                            id="location"
                            placeholder="e.g., 2km north of the village, near the river"
                          />
                        </div>
                      )}

                      {issueType === 'other' && (
                        <div className="space-y-2 animate-in fade-in duration-300">
                          <Label htmlFor="other-issue">
                            Please specify the issue
                          </Label>
                          <Input id="other-issue" value={otherIssue} onChange={(e) => setOtherIssue(e.target.value)} placeholder="Please describe the issue" />
                        </div>
                      )}

                      <div className="space-y-2">
                        <Label htmlFor="description">
                          Please provide a full description of the issue
                        </Label>
                        <Textarea
                          id="description"
                          placeholder="Please be as detailed as possible..."
                          rows={6}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>
                          Upload Supporting Documents or Photos (Optional)
                        </Label>
                        <label
                          htmlFor="dropzone-file"
                          className="flex h-48 w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-input bg-background/50 hover:bg-muted"
                        >
                          <div className="flex flex-col items-center justify-center pb-6 pt-5">
                            <UploadCloud className="mb-4 h-8 w-8 text-muted-foreground" />
                            <p className="mb-2 text-sm text-muted-foreground">
                              <span className="font-semibold">
                                Click to upload or drag and drop
                              </span>
                            </p>
                            <p className="text-xs text-muted-foreground">
                              PDF, JPG, PNG (MAX. 10MB)
                            </p>
                          </div>
                          <input
                            id="dropzone-file"
                            type="file"
                            className="hidden"
                          />
                        </label>
                      </div>

                      <Button
                        type="submit"
                        size="lg"
                        className="w-full"
                        disabled={!issueType}
                      >
                        Submit Report
                      </Button>
                    </form>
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

    