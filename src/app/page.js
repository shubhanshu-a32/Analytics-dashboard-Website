import Header from '@/components/layout/Header';
import Sidebar from '@/components/layout/Sidebar';
import MetricCard from '@/components/dashboard/MetricCard';
import LineChartCard from '@/components/dashboard/LineChartCard';
import BarChartCard from '@/components/dashboard/BarChartCard';
import PieChartCard from '@/components/dashboard/PieChartCard';
import DataTable from '@/components/dashboard/DataTable';
import { getDashboardData } from '@/lib/data';

export default async function DashboardPage() {
  const dashboardData = await getDashboardData();

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-950">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-6 md:p-8">
          {/* Key Metrics Cards */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <MetricCard
              title="Total Revenue"
              value={`$${dashboardData.totalRevenue.toLocaleString()}`}
              change="+12.5% vs last month"
              description="Revenue generated"
            />
            <MetricCard
              title="Total Users"
              value={dashboardData.totalUsers.toLocaleString()}
              change="+8.2% vs last month"
              description="Users engaged"
            />
            <MetricCard
              title="Conversions"
              value={dashboardData.conversions.toLocaleString()}
              change="-1.8% vs last month"
              description="Successful actions"
            />
            <MetricCard
              title="Growth Rate"
              value={`${dashboardData.growthRate}%`}
              change="+3.1% vs last month"
              description="Overall growth"
            />
          </section>

          {/* Charts Section */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <LineChartCard data={dashboardData.lineChartData} />
            <BarChartCard data={dashboardData.barChartData} />
            {/* Add more charts if needed, or put pie chart below */}
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div className="lg:col-span-2">
                 <DataTable data={dashboardData.tableData} />
            </div>
            <div className="lg:col-span-1">
                 <PieChartCard data={dashboardData.pieChartData} />
            </div>
          </section>

        </main>
      </div>
    </div>
  );
}