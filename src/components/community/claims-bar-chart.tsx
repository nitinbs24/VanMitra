
'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

type Props = {
  data: {
    name: string;
    count: number;
    fill: string;
  }[];
  translations: {
    claim_status_breakdown: string;
  };
};

export const ClaimsBarChart = ({ data, translations }: Props) => (
  <Card className="lg:col-span-2">
    <CardHeader>
      <CardTitle>{translations.claim_status_breakdown}</CardTitle>
    </CardHeader>
    <CardContent>
      <ResponsiveContainer width="100%" height={150}>
        <BarChart data={data} layout="vertical" margin={{ left: 10, right: 10 }}>
          <XAxis type="number" hide />
          <YAxis
            type="category"
            dataKey="name"
            axisLine={false}
            tickLine={false}
            width={100}
            className="text-xs sm:text-sm"
          />
          <Tooltip cursor={{ fill: 'hsl(var(--accent))' }} />
          <Bar dataKey="count" radius={[0, 4, 4, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </CardContent>
  </Card>
);
