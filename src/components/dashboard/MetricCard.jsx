import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, DollarSign, Users, Percent } from 'lucide-react';

export default function MetricCard({ title, value, change, description }) {
  let IconComponent;
  let changeColor = 'text-green-500';

  switch (title) {
    case 'Total Revenue':
      IconComponent = DollarSign;
      break;
    case 'Total Users':
      IconComponent = Users;
      break;
    case 'Conversions':
      IconComponent = TrendingUp; 
      if (change.includes('-')) changeColor = 'text-red-500';
      break;
    case 'Growth Rate':
      IconComponent = Percent;
      if (change.includes('-')) changeColor = 'text-red-500';
      break;
    default:
      IconComponent = TrendingUp;
  }

  return (
    <Card className="shadow-sm hover:shadow-md transition-shadow">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <IconComponent className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className={`text-xs ${changeColor}`}>{change}</p>
        <p className="text-xs text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}