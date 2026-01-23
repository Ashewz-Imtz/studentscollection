import { CollectionChart } from '@/components/dashboard/collection-chart';
import { InstructionLog } from '@/components/dashboard/instruction-log';
import { MetricCard } from '@/components/dashboard/metric-card';
import { PageHeader } from '@/components/page-header';
import { dashboardMetrics } from '@/lib/data';
import {
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign,
} from 'lucide-react';

const iconMap = {
  receivable: DollarSign,
  collected: CheckCircle,
  pending: Clock,
  overdue: AlertCircle,
};

export default function Home() {
  return (
    <>
      <PageHeader title="Dashboard" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {dashboardMetrics.map((metric) => (
          <MetricCard
            key={metric.id}
            title={metric.title}
            value={metric.value}
            icon={iconMap[metric.id as keyof typeof iconMap]}
            change={metric.change}
            changeType={metric.changeType}
          />
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mt-6">
        <div className="lg:col-span-3">
          <CollectionChart />
        </div>
        <div className="lg:col-span-2">
          <InstructionLog />
        </div>
      </div>
    </>
  );
}
