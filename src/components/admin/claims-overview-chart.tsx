
'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';

const data = [
  { name: 'Pending', total: 8 },
  { name: 'AI Verified', total: 3 },
  { name: 'Approved', total: 20 },
  { name: 'Rejected', total: 5 },
];

type ClaimsOverviewChartProps = {
  translations: {
    claims_overview: string;
    claims_overview_description: string;
    pending: string;
    ai_verified: string;
    approved: string;
    rejected: string;
    total: string;
  }
}

export function ClaimsOverviewChart({ translations }: ClaimsOverviewChartProps) {
  
  const chartData = data.map(item => ({
    ...item,
    name: translations[item.name.toLowerCase().replace(' ', '_') as keyof typeof translations] || item.name,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>{translations.claims_overview}</CardTitle>
        <CardDescription>{translations.claims_overview_description}</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="name"
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${value}`}
              width={30}
            />
            <Tooltip
              cursor={{ fill: 'hsl(var(--accent))', opacity: 0.5 }}
              contentStyle={{
                  backgroundColor: 'hsl(var(--background))',
                  borderRadius: 'var(--radius)',
                  border: '1px solid hsl(var(--border))',
              }}
              labelStyle={{ fontWeight: 'bold' }}
              formatter={(value, name) => [value, translations.total]}
            />
            <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

