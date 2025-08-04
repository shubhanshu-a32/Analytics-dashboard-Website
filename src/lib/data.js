export async function getDashboardData() {
  
  await new Promise((resolve) => setTimeout(resolve, 500));

  const generateRandomData = (count, min, max) => {
    return Array.from({ length: count }, () =>
      Math.floor(Math.random() * (max - min + 1)) + min
    );
  };

  const currentMonthData = generateRandomData(6, 300, 700);
  const lastMonthData = generateRandomData(6, 250, 650);

  return {
    totalRevenue: 1234567,
    totalUsers: 87654,
    conversions: 1234,
    growthRate: 15.3,
    lineChartData: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [
        {
          label: 'Current Month',
          data: currentMonthData,
          borderColor: '#3b82f6', // Blue
          backgroundColor: 'rgba(59, 130, 246, 0.2)',
          tension: 0.3,
          pointRadius: 4,
          pointBackgroundColor: '#3b82f6',
          pointBorderColor: '#ffffff',
          pointHoverRadius: 6,
        },
        {
          label: 'Last Month',
          data: lastMonthData,
          borderColor: '#6b7280', // Gray
          backgroundColor: 'rgba(107, 114, 128, 0.1)',
          tension: 0.3,
          borderDash: [5, 5],
          pointRadius: 2,
          pointBackgroundColor: '#6b7280',
          pointBorderColor: '#ffffff',
          pointHoverRadius: 4,
        },
      ],
    },
    barChartData: {
      labels: ['Product A', 'Product B', 'Product C', 'Product D', 'Product E'],
      datasets: [
        {
          label: 'Sales',
          data: generateRandomData(5, 50, 200),
          backgroundColor: [
            'rgba(59, 130, 246, 0.8)', // Blue
            'rgba(107, 114, 128, 0.8)', // Gray
            'rgba(16, 185, 129, 0.8)', // Green
            'rgba(245, 158, 11, 0.8)', // Yellow
            'rgba(239, 68, 68, 0.8)', // Red
          ],
          borderColor: [
            '#3b82f6', // Blue
            '#6b7280', // Gray
            '#10b981', // Green
            '#f59e0b', // Yellow
            '#ef4444', // Red
          ],
          borderWidth: 1,
        },
      ],
    },
    pieChartData: {
      labels: ['Email', 'Social Media', 'Organic Search', 'Referral', 'Direct'],
      datasets: [
        {
          data: [300, 150, 100, 50, 75],
          backgroundColor: [
            '#3b82f6', // Blue
            '#6b7280', // Gray
            '#10b981', // Green
            '#ef4444', // Red
            '#8b5cf6', // Purple
          ],
          borderColor: '#ffffff',
          borderWidth: 2,
        },
      ],
    },
    tableData: [
      {
        id: 'ORD001',
        customer: 'Alice Johnson',
        amount: 250.0,
        status: 'Completed',
        date: '2025-07-28',
      },
      {
        id: 'ORD002',
        customer: 'Bob Williams',
        amount: 120.5,
        status: 'Pending',
        date: '2025-07-27',
      },
      {
        id: 'ORD003',
        customer: 'Charlie Brown',
        amount: 500.0,
        status: 'Completed',
        date: '2025-07-26',
      },
      {
        id: 'ORD004',
        customer: 'Diana Prince',
        amount: 80.75,
        status: 'Cancelled',
        date: '2025-07-25',
      },
      {
        id: 'ORD005',
        customer: 'Eve Adams',
        amount: 320.0,
        status: 'Completed',
        date: '2025-07-24',
      },
      {
        id: 'ORD006',
        customer: 'Frank Miller',
        amount: 95.0,
        status: 'Pending',
        date: '2025-07-23',
      },
      {
        id: 'ORD007',
        customer: 'Grace Hopper',
        amount: 600.0,
        status: 'Completed',
        date: '2025-07-22',
      },
      {
        id: 'ORD008',
        customer: 'Harry Potter',
        amount: 150.0,
        status: 'Pending',
        date: '2025-07-21',
      },
      {
        id: 'ORD009',
        customer: 'Ivy Green',
        amount: 400.0,
        status: 'Completed',
        date: '2025-07-20',
      },
      {
        id: 'ORD010',
        customer: 'Jack Black',
        amount: 75.0,
        status: 'Cancelled',
        date: '2025-07-19',
      },
    ],
  };
}