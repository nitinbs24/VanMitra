
'use client';

import React, { useState, useEffect } from 'react';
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
import en from '@/app/locales/en/common.json';
import hi from '@/app/locales/hi/common.json';
import or from '@/app/locales/or/common.json';

type Locale = 'en' | 'hi' | 'or';
type Translations = typeof en;

const translations: Record<Locale, Translations> = { en, hi, or };

export default function UploadClaimPage() {
  const [isFileUploaded, setIsFileUploaded] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const [lang, setLang] = useState<Locale>('en');
  const [t, setT] = useState<Translations>(translations.en);

  useEffect(() => {
    setT(translations[lang]);
  }, [lang]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      setIsFileUploaded(true);
    }
  };

  const handleSubmit = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    setIsSubmitted(true);
  };

  const progressSteps = ['claim_submitted_step', 'under_review_step', 'verified_step'];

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
                <SidebarMenuButton href="/community/upload-claim" isActive>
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
                <SidebarMenuButton href="/community/report-issue">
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
                <h1 className="text-xl font-semibold">{t.upload_a_new_claim}</h1>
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
              <Card className="w-full max-w-4xl">
                <CardHeader>
                  <CardTitle className="font-headline text-3xl">
                    {t.submit_new_claim_title}
                  </CardTitle>
                  <CardDescription>
                    {t.submit_new_claim_description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {isSubmitted ? (
                    <div className="space-y-6 text-center animate-in fade-in duration-500">
                       <h2 className="text-2xl font-semibold">
                        {t.claim_submitted_successfully}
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
                                <p className="mt-2 text-xs text-center">{t[step as keyof Translations]}</p>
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
                        {t.claim_submitted_success_desc}
                       </p>
                    </div>
                  ) : (
                    <>
                      {/* Step 1 */}
                      <div className="space-y-4">
                        <h2 className="text-2xl font-semibold">
                          {t.step_1_title}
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
                                  {t.drag_and_drop_claim}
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
                            {t.step_2_title}
                          </h2>
                          <p className="text-sm text-muted-foreground">
                            {t.step_2_description}
                          </p>
                          <form className="grid grid-cols-1 gap-6 md:grid-cols-2">
                            <div className="space-y-2">
                              <Label htmlFor="claimant-name">
                                {t.claimant_name_label}
                              </Label>
                              <Input
                                id="claimant-name"
                                placeholder={t.claimant_name_placeholder}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="father-name">
                                {t.father_husband_name_label}
                              </Label>
                              <Input
                                id="father-name"
                                placeholder={t.father_husband_name_placeholder}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="claim-type">{t.claim_type_label}</Label>
                              <Select>
                                <SelectTrigger id="claim-type">
                                  <SelectValue placeholder={t.select_claim_type_placeholder} />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="ifr">
                                    {t.ifr_long}
                                  </SelectItem>
                                  <SelectItem value="cfr">
                                    {t.cfr_long}
                                  </SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="village">{t.village_label}</Label>
                              <Input id="village" placeholder={t.village_placeholder} />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="district">{t.district_label}</Label>
                              <Input id="district" placeholder={t.district_placeholder} />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="state">{t.state_label}</Label>
                              <Input id="state" placeholder={t.state_placeholder} />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="claim-area">
                                {t.claim_area_label}
                              </Label>
                              <Input
                                id="claim-area"
                                type="number"
                                placeholder="e.g., 2.5"
                              />
                            </div>
                            <div className="space-y-2 md:col-span-2">
                              <Label htmlFor="description">
                                {t.brief_description_label}
                              </Label>
                              <Textarea
                                id="description"
                                placeholder={t.brief_description_placeholder}
                                rows={4}
                              />
                            </div>
                          </form>
                          <Button size="lg" className="w-full md:w-auto" onClick={handleSubmit}>
                            {t.submit_claim_application}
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

    