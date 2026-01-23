import { CollectionChart } from '@/components/dashboard/collection-chart';
import { InstructionLog } from '@/components/dashboard/instruction-log';
import { MetricCard } from '@/components/dashboard/metric-card';
import { PageHeader } from '@/components/page-header';
import { dashboardMetrics, installmentMetrics } from '@/lib/data';
import {
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign,
  AlertTriangle,
  CalendarClock,
} from 'lucide-react';

const iconMap = {
  receivable: DollarSign,
  collected: CheckCircle,
  pending: Clock,
  overdue: AlertCircle,
};

const installmentIconMap = {
  overdue_students: AlertTriangle,
  todays_collection: DollarSign,
  upcoming_dues: CalendarClock,
  penalty_collected: DollarSign,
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

      <div className="mt-6 border-t pt-6">
        <h2 className="text-xl font-semibold tracking-tight mb-4">
          Installment & Fee Status
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {installmentMetrics.map((metric) => (
            <MetricCard
              key={metric.id}
              title={metric.title}
              value={metric.value}
              icon={
                installmentIconMap[metric.id as keyof typeof installmentIconMap]
              }
              change={metric.change}
              changeType={metric.changeType}
              isCurrency={metric.isCurrency}
            />
          ))}
        </div>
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
