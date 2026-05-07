
'use client'; // Required for Chart.js

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelopeOpen, faMousePointer, faCheckCircle, faHourglassHalf } from "@fortawesome/free-solid-svg-icons";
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
  TimeScale,
  ChartOptions,
} from 'chart.js';
import 'chartjs-adapter-date-fns';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  TimeScale
);

interface ResultTrackerProps {
  campaignName: string; // Name of the campaign being tracked
}

// Mock Data - Replace with actual fetching based on campaignName
const campaignResults = {
  totalSent: 120,
  opens: 18, // (15%)
  clicks: 4, // (3.3%)
  conversions: 1, // (0.8%) Example: Booked Tour
  status: 'Running', // Draft, Running, Completed
  timeline: [ // Mock data points for chart
    { date: new Date(Date.now() - 3 * 86400000), opens: 5, clicks: 1 },
    { date: new Date(Date.now() - 2 * 86400000), opens: 12, clicks: 3 },
    { date: new Date(Date.now() - 1 * 86400000), opens: 18, clicks: 4 },
  ],
  followUpStatus: [ // Example follow-up steps
      { client: 'Client A', status: 'Responded' },
      { client: 'Client B', status: 'Opened, No Click' },
      { client: 'Client C', status: 'Clicked, No Response' },
  ]
};

const chartOptions: ChartOptions<'line'> = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { position: 'top', labels: { color: 'hsl(var(--muted-foreground))' } },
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
      type: 'time',
      time: { unit: 'day', tooltipFormat: 'PP' },
       ticks: { color: 'hsl(var(--muted-foreground))' },
       grid: { color: 'hsl(var(--border) / 0.5)' }
    },
    y: {
      beginAtZero: true,
      ticks: { color: 'hsl(var(--muted-foreground))' },
      grid: { color: 'hsl(var(--border) / 0.5)' },
      title: { display: true, text: 'Count', color: 'hsl(var(--muted-foreground))' }
    },
  },
};


export default function ResultTracker({ campaignName }: ResultTrackerProps) {

  const openRate = campaignResults.totalSent > 0 ? ((campaignResults.opens / campaignResults.totalSent) * 100).toFixed(1) : 0;
  const clickRate = campaignResults.opens > 0 ? ((campaignResults.clicks / campaignResults.opens) * 100).toFixed(1) : 0; // Click-through rate (CTR) based on opens

  const chartData = {
    labels: campaignResults.timeline.map(point => point.date),
    datasets: [
      {
        label: 'Opens',
        data: campaignResults.timeline.map(point => ({ x: point.date.getTime(), y: point.opens })),
        borderColor: 'hsl(var(--primary))',
        tension: 0.1,
      },
      {
        label: 'Clicks',
        data: campaignResults.timeline.map(point => ({ x: point.date.getTime(), y: point.clicks })),
        borderColor: 'hsl(var(--accent))',
        tension: 0.1,
      },
    ],
  };


  return (
    <Card className="border-dashed border-2 border-muted-foreground/50 p-4 bg-transparent shadow-none">
       <CardContent className="p-0 space-y-6">
           {/* Header Info */}
           <div>
               <h4 className="font-semibold text-base">Tracking: <span className="text-primary">{campaignName}</span></h4>
                <Badge variant={campaignResults.status === 'Running' ? 'default' : 'outline'}>Status: {campaignResults.status}</Badge>
           </div>

           {/* KPI Row */}
           <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <Card className="p-3">
                    <CardDescription className="text-xs mb-1">Total Sent</CardDescription>
                    <CardTitle className="text-2xl">{campaignResults.totalSent}</CardTitle>
                </Card>
                 <Card className="p-3">
                    <CardDescription className="text-xs mb-1">Opens</CardDescription>
                    <CardTitle className="text-2xl">{campaignResults.opens} <span className="text-base text-muted-foreground">({openRate}%)</span></CardTitle>
                </Card>
                 <Card className="p-3">
                    <CardDescription className="text-xs mb-1">Clicks (on Open)</CardDescription>
                    <CardTitle className="text-2xl">{campaignResults.clicks} <span className="text-base text-muted-foreground">({clickRate}%)</span></CardTitle>
                </Card>
                 <Card className="p-3">
                    <CardDescription className="text-xs mb-1">Conversions</CardDescription>
                    <CardTitle className="text-2xl">{campaignResults.conversions}</CardTitle>
                </Card>
           </div>

            {/* Performance Timeline Chart */}
           <div>
              <h5 className="font-semibold text-sm mb-2">Performance Over Time</h5>
              <div className="h-[200px]">
                  <Line options={chartOptions} data={chartData} />
              </div>
           </div>

            {/* Follow-up Status Table (Example) */}
           {/* <div>
               <h5 className="font-semibold text-sm mb-2">Follow-up Status (Mock)</h5>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Client</TableHead>
                            <TableHead>Status</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {campaignResults.followUpStatus.map((item, index) => (
                            <TableRow key={index}>
                                <TableCell>{item.client}</TableCell>
                                <TableCell>
                                    <Badge variant={item.status === 'Responded' ? 'default' : 'outline'}>{item.status}</Badge>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
           </div> */}

       </CardContent>
    </Card>
  );
}
