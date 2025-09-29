
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type Props = {
  stats: {
    total: number;
    approved: number;
    pending: number;
  };
  translations: {
    total_submitted_claims: string;
    approved_claims: string;
    pending_claims: string;
  };
};

export const ClaimStatsCards = ({ stats, translations }: Props) => (
  <>
    <Card>
      <CardHeader>
        <CardTitle>{translations.total_submitted_claims}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-4xl font-bold">{stats.total}</p>
      </CardContent>
    </Card>
    <Card>
      <CardHeader>
        <CardTitle>{translations.approved_claims}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-4xl font-bold">{stats.approved}</p>
      </CardContent>
    </Card>
    <Card>
      <CardHeader>
        <CardTitle>{translations.pending_claims}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-4xl font-bold">{stats.pending}</p>
      </CardContent>
    </Card>
  </>
);
