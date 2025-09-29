
'use client';

import { useState, useEffect } from 'react';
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
import en from '@/app/locales/en/common.json';
import hi from '@/app/locales/hi/common.json';
import or from '@/app/locales/or/common.json';

type Locale = 'en' | 'hi' | 'or';
type Translations = typeof en;

const translations: Record<Locale, Translations> = { en, hi, or };

type IssueType = 'claim' | 'incident' | 'other' | '';

export default function ReportIssuePage() {
  const [issueType, setIssueType] = useState<IssueType>('');
  const [otherIssue, setOtherIssue] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const [lang, setLang] = useState<Locale>('en');
  const [t, setT] = useState<Translations>(translations.en);

  useEffect(() => {
    setT(translations[lang]);
  }, [lang]);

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
              <h2 className="text-lg font-semibold">{t.community_portal}</h2>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton href="/community/dashboard">
                  <Home />
                  {t.dashboard}
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/community/upload-claim">
                  <Upload />
                  {t.upload_claim}
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/community/decision-support">
                  <Lightbulb />
                  {t.decision_support}
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/community/report-issue" isActive>
                  <Flag />
                  {t.report_an_issue}
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/community/forest-watchdog">
                  <Binoculars />
                  {t.forest_watchdog}
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
            <Button variant="ghost" href="/">
              {t.logout}
            </Button>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
          <div className="flex h-full flex-col">
            <header className="flex h-14 items-center justify-between gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6">
              <div className="flex items-center gap-4">
                <SidebarTrigger />
                <h1 className="text-xl font-semibold">{t.report_an_issue}</h1>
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
            <main className="flex flex-1 items-center justify-center p-4 md:p-8">
              <Card className="w-full max-w-2xl">
                <CardHeader>
                  <CardTitle className="font-headline text-3xl">
                    {t.report_an_issue}
                  </CardTitle>
                  <CardDescription>
                    {t.report_issue_description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {isSubmitted ? (
                    <div className="flex flex-col items-center justify-center gap-4 rounded-lg bg-background p-8 text-center animate-in fade-in duration-500">
                      <CheckCircle className="h-12 w-12 text-green-500" />
                      <h2 className="text-2xl font-semibold">{t.report_submitted}</h2>
                      <p className="text-muted-foreground">
                        {t.report_submitted_description}
                      </p>
                      <Button onClick={() => setIsSubmitted(false)}>
                        {t.submit_another_report}
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="space-y-2">
                        <Label htmlFor="issue-type">
                          {t.nature_of_issue_label}
                        </Label>
                        <Select
                          onValueChange={(value) =>
                            setIssueType(value as IssueType)
                          }
                          value={issueType}
                        >
                          <SelectTrigger id="issue-type">
                            <SelectValue placeholder={t.select_issue_type_placeholder} />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="claim">
                              {t.issue_type_claim}
                            </SelectItem>
                            <SelectItem value="incident">
                              {t.issue_type_incident}
                            </SelectItem>
                            <SelectItem value="other">{t.other}</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {issueType === 'claim' && (
                        <div className="space-y-2 animate-in fade-in duration-300">
                          <Label htmlFor="claim-id">
                            {t.enter_claim_id_label}
                          </Label>
                          <Input id="claim-id" placeholder="#FRA005" />
                        </div>
                      )}

                      {issueType === 'incident' && (
                        <div className="space-y-2 animate-in fade-in duration-300">
                          <Label htmlFor="location">
                            {t.describe_incident_location_label}
                          </Label>
                          <Input
                            id="location"
                            placeholder={t.incident_location_placeholder}
                          />
                        </div>
                      )}

                      {issueType === 'other' && (
                        <div className="space-y-2 animate-in fade-in duration-300">
                          <Label htmlFor="other-issue">
                            {t.specify_issue_label}
                          </Label>
                          <Input id="other-issue" value={otherIssue} onChange={(e) => setOtherIssue(e.target.value)} placeholder={t.specify_issue_placeholder} />
                        </div>
                      )}

                      <div className="space-y-2">
                        <Label htmlFor="description">
                          {t.full_description_label}
                        </Label>
                        <Textarea
                          id="description"
                          placeholder={t.full_description_placeholder}
                          rows={6}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>
                          {t.upload_documents_label}
                        </Label>
                        <label
                          htmlFor="dropzone-file"
                          className="flex h-48 w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-input bg-background/50 hover:bg-muted"
                        >
                          <div className="flex flex-col items-center justify-center pb-6 pt-5">
                            <UploadCloud className="mb-4 h-8 w-8 text-muted-foreground" />
                            <p className="mb-2 text-sm text-muted-foreground">
                              <span className="font-semibold">
                                {t.click_to_upload}
                              </span>
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {t.file_types_and_size}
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
                        {t.submit_report}
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </main>
          </div>
        </SidebarInset>
      </div>
    