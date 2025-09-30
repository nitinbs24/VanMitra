
'use client';

import React, { useState, useEffect } from 'react';
import {
  Home,
  Upload,
  Flag,
  UploadCloud,
  CheckCircle,
  Circle,
  Globe,
  Loader2,
  FileCheck,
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
import {
  extractClaimDetails,
  ExtractClaimDetailsOutput,
} from '@/ai/flows/extract-claim-details';
import { useToast } from '@/hooks/use-toast';
import { storage } from '@/lib/firebase';
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { Progress } from '@/components/ui/progress';

type Locale = 'en' | 'hi' | 'or';
type Translations = typeof en;

const translations: Record<Locale, Translations> = { en, hi, or };
type UploadStatus = 'idle' | 'uploading' | 'success' | 'error' | 'processing';

export default function UploadClaimPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [claimId, setClaimId] = useState('');
  const [formData, setFormData] = useState<Partial<ExtractClaimDetailsOutput>>(
    {}
  );
  
  const [lang, setLang] = useState<Locale>('en');
  const [t, setT] = useState<Translations>(translations.en);
  const { toast } = useToast();

  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStatus, setUploadStatus] = useState<UploadStatus>('idle');
  const [fileName, setFileName] = useState<string | null>(null);

  useEffect(() => {
    setT(translations[lang]);
  }, [lang]);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploadStatus('uploading');
    setUploadProgress(0);
    setFileName(file.name);
    setFormData({});

    const storageRef = ref(storage, `claims/${file.name}`);
    const uploadTask = uploadBytesResumable(storageRef, file);

    uploadTask.on('state_changed', 
      (snapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        setUploadProgress(progress);
      }, 
      (error) => {
        console.error("Upload failed:", error);
        setUploadStatus('error');
        toast({
          variant: 'destructive',
          title: 'Upload Failed',
          description: 'There was an error uploading your file. Please try again.',
        });
      }, 
      () => {
        setUploadStatus('success');
        toast({
          title: 'File Uploaded Successfully!',
          description: 'Now processing the document to extract details.',
        });

        getDownloadURL(uploadTask.snapshot.ref).then(async (downloadURL) => {
          // Now that we have the URL, we can proceed with OCR
          setUploadStatus('processing');
          
          const reader = new FileReader();
          reader.readAsDataURL(file);
          reader.onload = async () => {
            const dataUri = reader.result as string;
            try {
              const result = await extractClaimDetails({ documentDataUri: dataUri });
              setFormData(result);
              toast({
                title: 'Details Extracted',
                description: 'Please review the auto-filled form for accuracy.',
              });
            } catch (error) {
              console.error("OCR failed:", error);
              toast({
                variant: 'destructive',
                title: 'OCR Failed',
                description: 'Could not extract details from the document. Please fill the form manually.',
              });
            } finally {
              setUploadStatus('idle'); // Back to idle after processing
            }
          };
        });
      }
    );
  };


  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSelectChange = (id: string, value: string) => {
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    // Generate a random claim ID
    const randomId = `#FRA-${formData.state?.toUpperCase() || 'XX'}-${Math.floor(10000 + Math.random() * 90000)}`;
    setClaimId(randomId);
    setIsSubmitted(true);
  };

  const progressSteps = ['claim_submitted_step', 'under_review_step', 'verified_step'];

  const isProcessing = uploadStatus === 'processing';
  const isUploading = uploadStatus === 'uploading';
  const isOCRSuccess = Object.keys(formData).length > 0;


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
                <SidebarMenuButton href="/community/report-issue">
                  <Flag />
                  {t.report_an_issue}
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
            <header className="flex h-14 shrink-0 items-center justify-between gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6">
              <div className="flex items-center gap-4">
                <SidebarTrigger />
                <h1 className="text-lg font-semibold md:text-xl">{t.upload_a_new_claim}</h1>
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
                    <DropdownMenuLabel className="font-bold">{t.language}</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onSelect={() => setLang('en')} className="font-bold">{t.english}</DropdownMenuItem>
                    <DropdownMenuItem onSelect={() => setLang('hi')} className="font-bold">{t.hindi}</DropdownMenuItem>
                    <DropdownMenuItem onSelect={() => setLang('or')} className="font-bold">{t.odia}</DropdownMenuItem>
                    <DropdownMenuItem className="font-bold">{t.bengali}</DropdownMenuItem>
                    <DropdownMenuItem className="font-bold">{t.tamil}</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </header>
            <main className="flex-1 p-4 md:p-8">
              <Card className="w-full">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl md:text-3xl">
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
                      <div className='p-4 bg-muted rounded-md'>
                        <p className="text-sm text-muted-foreground">{t.your_claim_id}</p>
                        <p className="text-2xl font-bold tracking-wider">{claimId}</p>
                      </div>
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
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {/* Step 1 */}
                      <div className="space-y-4">
                        <h2 className="text-xl md:text-2xl font-semibold">
                          {t.step_1_title}
                        </h2>
                        <label
                          htmlFor="dropzone-file"
                          className={cn(
                            "flex h-full min-h-[300px] w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-input bg-background/50 text-center hover:bg-muted",
                            (isUploading || isProcessing) && "cursor-not-allowed"
                          )}
                        >
                          <div className="flex flex-col items-center justify-center pb-6 pt-5">
                            {uploadStatus === 'success' || isOCRSuccess ? (
                                <FileCheck className="mb-4 h-12 w-12 text-green-500" />
                            ) : (
                                <UploadCloud className="mb-4 h-8 w-8 text-muted-foreground" />
                            )}
                            
                            <p className="mb-2 text-sm text-muted-foreground">
                              <span className="font-semibold">
                                {t.drag_and_drop_claim}
                              </span>
                            </p>
                            <p className="text-xs text-muted-foreground">
                              PDF, PNG, JPG (MAX. 10MB)
                            </p>
                          </div>
                          <input
                            id="dropzone-file"
                            type="file"
                            className="hidden"
                            accept=".pdf,.png,.jpg,.jpeg"
                            onChange={handleFileChange}
                            disabled={isUploading || isProcessing}
                          />
                        </label>
                         {isUploading && (
                            <div className="space-y-2">
                                <div className="flex justify-between text-sm font-medium">
                                    <p>Uploading {fileName}...</p>
                                    <p>{Math.round(uploadProgress)}%</p>
                                </div>
                                <Progress value={uploadProgress} />
                            </div>
                        )}
                      </div>

                      {/* Step 2 */}
                      <div className="space-y-4">
                          <h2 className="text-xl md:text-2xl font-semibold flex items-center gap-2">
                            {t.step_2_title}
                            {isProcessing && <Loader2 className="h-5 w-5 animate-spin" />}
                          </h2>
                          <p className="text-sm text-muted-foreground">
                            {t.step_2_description}
                          </p>
                          <form className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                            <div className="space-y-2 sm:col-span-2">
                              <Label htmlFor="claimantName">
                                {t.claimant_name_label}
                              </Label>
                              <Input
                                id="claimantName"
                                placeholder={t.claimant_name_placeholder}
                                value={formData.claimantName || ''}
                                onChange={handleFormChange}
                                disabled={isProcessing || !isOCRSuccess}
                              />
                            </div>
                            <div className="space-y-2 sm:col-span-2">
                              <Label htmlFor="fatherOrHusbandName">
                                {t.father_husband_name_label}
                              </Label>
                              <Input
                                id="fatherOrHusbandName"
                                placeholder={t.father_husband_name_placeholder}
                                value={formData.fatherOrHusbandName || ''}
                                onChange={handleFormChange}
                                disabled={isProcessing || !isOCRSuccess}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="claimType">{t.claim_type_label}</Label>
                              <Select
                                value={formData.claimType || ''}
                                onValueChange={(value) => handleSelectChange('claimType', value)}
                                disabled={isProcessing || !isOCRSuccess}
                              >
                                <SelectTrigger id="claimType">
                                  <SelectValue placeholder={t.select_claim_type_placeholder} />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="IFR">
                                    {t.ifr_long}
                                  </SelectItem>
                                  <SelectItem value="CFR">
                                    {t.cfr_long}
                                  </SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                             <div className="space-y-2">
                              <Label htmlFor="claimArea">
                                {t.claim_area_label}
                              </Label>
                              <Input
                                id="claimArea"
                                placeholder="e.g., 2.5 Hectares"
                                value={formData.claimArea || ''}
                                onChange={handleFormChange}
                                disabled={isProcessing || !isOCRSuccess}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="village">{t.village_label}</Label>
                              <Input
                                id="village"
                                placeholder={t.village_placeholder}
                                value={formData.village || ''}
                                onChange={handleFormChange}
                                disabled={isProcessing || !isOCRSuccess}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="district">{t.district_label}</Label>
                              <Input
                                id="district"
                                placeholder={t.district_placeholder}
                                value={formData.district || ''}
                                onChange={handleFormChange}
                                disabled={isProcessing || !isOCRSuccess}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="state">{t.state_label}</Label>
                              <Input
                                id="state"
                                placeholder={t.state_placeholder}
                                value={formData.state || ''}
                                onChange={handleFormChange}
                                disabled={isProcessing || !isOCRSuccess}
                              />
                            </div>
                           
                            <div className="space-y-2 sm:col-span-2">
                              <Label htmlFor="briefDescription">
                                {t.brief_description_label}
                              </Label>
                              <Textarea
                                id="briefDescription"
                                placeholder={t.brief_description_placeholder}
                                rows={4}
                                value={formData.briefDescription || ''}
                                onChange={handleFormChange}
                                disabled={isProcessing || !isOCRSuccess}
                              />
                            </div>
                          </form>
                          <Button size="lg" className="w-full sm:w-auto" onClick={handleSubmit} disabled={isProcessing || !isOCRSuccess}>
                             {isProcessing ? t.processing : t.submit_claim_application}
                          </Button>
                        </div>
                    </div>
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
