
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import type { Claim } from '@/data/mock-claims';

type Props = {
  claim: Claim;
  isOpen: boolean;
  onOpenChange: () => void;
  translations: {
    claim_details: string;
    timeline: string;
    documents: string;
    upload_new_document: string;
    raise_a_dispute: string;
  };
};

export const ClaimDetailsSheet = ({
  claim,
  isOpen,
  onOpenChange,
  translations,
}: Props) => (
  <Sheet open={isOpen} onOpenChange={onOpenChange}>
    <SheetContent>
      <SheetHeader>
        <SheetTitle>
          {translations.claim_details}: {claim.claimId}
        </SheetTitle>
      </SheetHeader>
      <div className="py-4">
        <h3 className="text-lg font-semibold">{translations.timeline}</h3>
        {/* Visual timeline component would go here */}
        <div className="mt-2 text-sm text-gray-500">
          Timeline placeholder
        </div>
      </div>
      <div className="py-4">
        <h3 className="text-lg font-semibold">{translations.documents}</h3>
        {/* Document list component would go here */}
        <div className="mt-2 text-sm text-gray-500">
          Document list placeholder
        </div>
      </div>
      <div className="mt-4 flex space-x-2">
        <Dialog>
          <DialogTrigger asChild>
            <Button>{translations.upload_new_document}</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{translations.upload_new_document}</DialogTitle>
            </DialogHeader>
            {/* Upload form would go here */}
            <div>Upload form placeholder</div>
          </DialogContent>
        </Dialog>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="destructive">{translations.raise_a_dispute}</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{translations.raise_a_dispute}</DialogTitle>
            </DialogHeader>
            {/* Dispute form would go here */}
            <div>Dispute form placeholder</div>
          </DialogContent>
        </Dialog>
      </div>
    </SheetContent>
  </Sheet>
);
