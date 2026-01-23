import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { cn, formatCurrency } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';
import { ArrowDown, ArrowUp } from 'lucide-react';

type MetricCardProps = {
  title: string;
  value: number;
  icon: LucideIcon;
  change: string;
  changeType: 'increase' | 'decrease';
  isCurrency?: boolean;
};

export function MetricCard({
  title,
  value,
  icon: Icon,
  change,
  changeType,
  isCurrency = true,
}: MetricCardProps) {
  const isIncrease = changeType === 'increase';

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{isCurrency ? formatCurrency(value) : value}</div>
        <p
          className={cn(
            'text-xs text-muted-foreground flex items-center',
            isIncrease ? 'text-green-600' : 'text-red-600'
          )}
        >
          {isIncrease ? (
            <ArrowUp className="h-3 w-3 mr-1" />
          ) : (
            <ArrowDown className="h-3 w-3 mr-1" />
          )}
          {change}
        </p>
      </CardContent>
    </Card>
  );
}
