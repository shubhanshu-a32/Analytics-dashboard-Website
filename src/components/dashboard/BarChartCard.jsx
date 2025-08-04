"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function BarChartCard({ data }) {
  const { theme } = useTheme();
  const [chartOptions, setChartOptions] = useState({});

  useEffect(() => {
    const textColor = theme === 'dark' ? '#ffffff' : '#374151';
    const gridColor = theme === 'dark' ? '#374151' : '#e5e7eb';

    setChartOptions({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top',
          labels: {
            color: textColor,
          },
        },
        title: {
          display: false,
          text: 'Product Sales',
          color: textColor,
        },
        tooltip: {
          mode: 'index',
          intersect: false,
        },
      },
      scales: {
        x: {
          ticks: {
            color: textColor,
          },
          grid: {
            color: gridColor,
          },
        },
        y: {
          ticks: {
            color: textColor,
          },
          grid: {
            color: gridColor,
          },
        },
      },
    });
  }, [theme]);

  return (
    <Card className="shadow-sm hover:shadow-md transition-shadow">
      <CardHeader>
        <CardTitle>Product Sales</CardTitle>
        <CardDescription>Top performing products this month.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          {chartOptions.plugins && <Bar data={data} options={chartOptions} />}
        </div>
      </CardContent>
    </Card>
  );
}