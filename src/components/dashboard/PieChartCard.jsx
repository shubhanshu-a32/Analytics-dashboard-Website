"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function PieChartCard({ data }) {
  const { theme } = useTheme();
  const [chartOptions, setChartOptions] = useState({});

  useEffect(() => {
    const textColor = theme === 'dark' ? '#ffffff' : '#374151';

    setChartOptions({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'right', 
          labels: {
            color: textColor,
            usePointStyle: true, 
          },
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              let label = context.label || '';
              if (label) {
                label += ': ';
              }
              if (context.parsed !== null) {
                label += new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(context.parsed); // Example for currency
              }
              return label;
            },
          },
        },
      },
    });
  }, [theme]);

  return (
    <Card className="shadow-sm hover:shadow-md transition-shadow">
      <CardHeader>
        <CardTitle>Traffic Sources</CardTitle>
        <CardDescription>Distribution of website traffic.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full flex justify-center items-center">
          {chartOptions.plugins && <Pie data={data} options={chartOptions} />}
        </div>
      </CardContent>
    </Card>
  );
}