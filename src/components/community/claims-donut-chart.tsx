
'use client';

import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

type Props = {
  data: {
    name: string;
    value: number;
    fill: string;
  }[];
  translations: {
    claim_status_breakdown: string;
  };
};

export const ClaimsDonutChart = ({ data, translations }: Props) => (
  <Card>
    <CardHeader>
      <CardTitle>{translations.claim_status_breakdown}</CardTitle>
    </CardHeader>
    <CardContent>
      <PieChart width={250} height={250}>
        <Pie
          data={data}
          cx={120}
          cy={100}
          innerRadius={60}
          outerRadius={80}
          fill="#8884d8"
          paddingAngle={5}
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.fill} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </CardContent>
  </Card>
);
