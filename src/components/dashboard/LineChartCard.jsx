"use client"; 

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function LineChartCard({ data }) {
  const { theme } = useTheme();
  const [chartOptions, setChartOptions] = useState({});

  useEffect(() => {
    const textColor = theme === 'dark' ? '#ffffff' : '#374151';
    const gridColor = theme === 'dark' ? '#374151' : '#e5e7eb';

    setChartOptions({
      responsive: true,
      maintainAspectRatio: false, // Allows chart to fill container
      plugins: {
        legend: {
          position: 'top',
          labels: {
            color: textColor,
          },
        },
        title: {
          display: false,
          text: 'Monthly Performance',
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
        <CardTitle>Monthly Performance</CardTitle>
        <CardDescription>Performance of current vs last month.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full"> {/* Adjust height as needed */}
          {chartOptions.plugins && <Line data={data} options={chartOptions} />}
        </div>
      </CardContent>
    </Card>
  );
}