
'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { kpiMockData } from "@/lib/mock-data";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMap, faCheckCircle, faChartLine, faUsers } from '@fortawesome/free-solid-svg-icons';
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: number; // Percentage change
  subtext?: string;
  icon: any;
  iconBgClass?: string;
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value, change, subtext, icon, iconBgClass = "bg-primary/10 text-primary" }) => {
  const changeText = change !== undefined ? `${change > 0 ? '+' : ''}${change}%` : '';

  return (
    <Card className="shadow-md hover:shadow-lg transition-shadow duration-300 p-4 sm:p-6 rounded-lg"> {/* Increased padding */}
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-0">
        <CardTitle className="text-xs sm:text-sm font-semibold text-muted-foreground">{title}</CardTitle>
        <div className={cn("p-1.5 sm:p-2 rounded-md", iconBgClass)}>
          <FontAwesomeIcon icon={icon} className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="text-2xl sm:text-3xl font-bold text-foreground">{typeof value === 'number' ? value.toLocaleString() : value}</div>
        <div className="flex items-center text-xs mt-1">
          {change !== undefined && (
            <Badge variant="outline" className={cn(
              "mr-1 sm:mr-2 border-none px-1 py-0.5 sm:px-1.5 font-normal text-xs",
              change > 0 ? "bg-green-100 text-green-700 dark:bg-green-800/30 dark:text-green-300" : "bg-red-100 text-red-700 dark:bg-red-800/30 dark:text-red-300"
            )}>
              {changeText}
            </Badge>
          )}
          {subtext && <p className="text-muted-foreground text-xs sm:text-sm">{subtext}</p>}
        </div>
      </CardContent>
    </Card>
  );
};

export default function KPIWidgets() {
  const { totalPlots, plotsChange, soldPlots, soldPlotsChange, totalRevenue, revenueChange, activeAgents, activeAgentsChange } = kpiMockData;

  return (
    <div className="grid gap-4 md:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
      <MetricCard
        title="Total Plots"
        value={totalPlots}
        change={plotsChange}
        subtext="Across all estates"
        icon={faMap}
        iconBgClass="bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
      />
      <MetricCard
        title="Plots Sold"
        value={soldPlots}
        change={soldPlotsChange}
        subtext="Lifetime sales"
        icon={faCheckCircle}
        iconBgClass="bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400"
      />
      <MetricCard
        title="Revenue (NGN)"
        value={totalRevenue.toLocaleString()}
        change={revenueChange}
        subtext="This fiscal year"
        icon={faChartLine}
        iconBgClass="bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400"
      />
      <MetricCard
        title="Active Agents"
        value={activeAgents}
        change={activeAgentsChange}
        subtext="Online / Available"
        icon={faUsers}
        iconBgClass="bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400"
      />
    </div>
  );
}
