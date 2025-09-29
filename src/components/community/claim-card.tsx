
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Claim } from '@/data/mock-claims';

type Props = {
  claim: Claim;
  onViewDetails: () => void;
  translations: {
    last_updated: string;
    view_details: string;
  };
};

export const ClaimCard = ({ claim, onViewDetails, translations }: Props) => (
  <Card>
    <CardHeader>
      <div className="flex justify-between">
        <CardTitle>{claim.claimId}</CardTitle>
        <Badge
          className={
            claim.status === 'Approved'
              ? 'bg-green-500'
              : claim.status === 'Pending'
                ? 'bg-yellow-500'
                : 'bg-red-500'
          }
        >
          {claim.status}
        </Badge>
      </div>
    </CardHeader>
    <CardContent>
      <p>
        {translations.last_updated}: {claim.lastUpdated}
      </p>
      <Button onClick={onViewDetails} className="mt-4">
        {translations.view_details}
      </Button>
    </CardContent>
  </Card>
);
