'use client'; // Required for Chart.js and state

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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
  TimeScale, // Import TimeScale for time-based charts
  ChartOptions,
} from 'chart.js';
import 'chartjs-adapter-date-fns'; // Import adapter
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faServer, faTrafficLight, faClock } from "@fortawesome/free-solid-svg-icons";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  TimeScale // Register TimeScale
);

// Mock Data - Replace with actual fetching
const systemHealthData = {
  serverUptime: 99.98, // percentage
  websiteStatus: 'Operational', // Operational, Degraded, Outage
  averageResponseTime: 120, // ms
  trafficLast24Hours: {
    labels: Array.from({ length: 24 }, (_, i) => new Date(Date.now() - (24 - i) * 3600 * 1000)), // Last 24 hours
    data: Array.from({ length: 24 }, () => Math.floor(Math.random() * 500 + 100)), // Random traffic data
  },
};

const trafficChartOptions: ChartOptions<'line'> = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    title: { display: false },
     tooltip: {
         backgroundColor: 'hsl(var(--background))',
         titleColor: 'hsl(var(--foreground))',
         bodyColor: 'hsl(var(--foreground))',
         borderColor: 'hsl(var(--border))',
         borderWidth: 1,
     }
  },
  scales: {
    x: {
      type: 'time', // Use time scale
      time: {
        unit: 'hour',
        tooltipFormat: 'PPpp', // Format for tooltip
         displayFormats: {
           hour: 'HH:00' // Display format for axis labels
        }
      },
       ticks: { color: 'hsl(var(--muted-foreground))' },
       grid: { color: 'hsl(var(--border) / 0.5)' }
    },
    y: {
      beginAtZero: true,
       ticks: { color: 'hsl(var(--muted-foreground))' },
       grid: { color: 'hsl(var(--border) / 0.5)' },
      title: {
          display: true,
          text: 'Visitors',
          color: 'hsl(var(--muted-foreground))'
      }
    },
  },
};


export default function SystemHealthPage() {

   const getStatusColor = (status: string) => {
    switch (status) {
      case 'Operational': return 'text-green-500';
      case 'Degraded': return 'text-yellow-500';
      case 'Outage': return 'text-red-500';
      default: return 'text-muted-foreground';
    }
  };

  const trafficChartData = {
    labels: systemHealthData.trafficLast24Hours.labels,
    datasets: [
      {
        label: 'Website Traffic',
        data: systemHealthData.trafficLast24Hours.data,
        borderColor: 'hsl(var(--primary))',
        backgroundColor: 'hsla(var(--primary-hsl) / 0.1)', // Use HSL for transparency
        fill: true,
        tension: 0.3,
        pointRadius: 0, // Hide points for cleaner look
      },
    ],
  };
   // Add primary-hsl to :root if not present
   // Example: --primary-hsl: 122 47% 34%;


  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>System Health Dashboard</CardTitle>
          <CardDescription>Overview of critical system statuses and performance.</CardDescription>
        </CardHeader>
        <CardContent>
           {/* KPI Cards */}
           <div className="grid gap-4 md:grid-cols-3 mb-8">
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Server Uptime</CardTitle>
                    <FontAwesomeIcon icon={faServer} className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{systemHealthData.serverUptime}%</div>
                    <p className="text-xs text-muted-foreground">Target: 99.95%</p>
                </CardContent>
             </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Website Status</CardTitle>
                    <FontAwesomeIcon icon={faTrafficLight} className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className={`text-2xl font-bold ${getStatusColor(systemHealthData.websiteStatus)}`}>{systemHealthData.websiteStatus}</div>
                    <p className="text-xs text-muted-foreground">Real-time check</p>
                </CardContent>
             </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Avg. Response Time</CardTitle>
                    <FontAwesomeIcon icon={faClock} className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{systemHealthData.averageResponseTime} ms</div>
                    <p className="text-xs text-muted-foreground">Last 60 minutes</p>
                </CardContent>
             </Card>
           </div>

            {/* Traffic Chart */}
            <Card>
                <CardHeader>
                    <CardTitle>Website Traffic (Last 24 Hours)</CardTitle>
                    <CardDescription>Visitor count per hour.</CardDescription>
                </CardHeader>
                <CardContent className="h-[300px]">
                   <Line options={trafficChartOptions} data={trafficChartData} />
                </CardContent>
            </Card>
            {/* Add more monitoring components like error logs, database status, etc. */}
        </CardContent>
      </Card>
    </div>
  );
}
