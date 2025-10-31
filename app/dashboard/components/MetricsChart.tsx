'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface MetricsChartProps {
  data: Array<{
    date: string;
    visits: number;
    conversions: number;
    cost: number;
  }>;
}

export default function MetricsChart({ data }: MetricsChartProps) {
  const chartData = data.map(item => ({
    ...item,
    date: new Date(item.date).toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'short'
    })
  }));

  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="date" 
            fontSize={12}
          />
          <YAxis fontSize={12} />
          <Tooltip />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="visits" 
            stroke="#3b82f6" 
            strokeWidth={2}
            name="Визиты"
          />
          <Line 
            type="monotone" 
            dataKey="conversions" 
            stroke="#10b981" 
            strokeWidth={2}
            name="Конверсии"
          />
          <Line 
            type="monotone" 
            dataKey="cost" 
            stroke="#f59e0b" 
            strokeWidth={2}
            name="Затраты (₽)"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
