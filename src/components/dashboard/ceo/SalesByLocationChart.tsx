
'use client';

import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions,
} from 'chart.js';
import { kpiMockData } from '@/lib/mock-data';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const options: ChartOptions<'bar'> = {
  responsive: true,
  maintainAspectRatio: false,
  indexAxis: 'y' as const,
  plugins: {
    legend: {
      display: false,
    },
    title: {
      display: false,
    },
    tooltip: {
         backgroundColor: 'hsl(var(--background))',
         titleColor: 'hsl(var(--foreground))',
         bodyColor: 'hsl(var(--foreground))',
         borderColor: 'hsl(var(--border))',
         borderWidth: 1,
         callbacks: {
            label: function(context) {
                let label = context.dataset.label || '';
                if (label) {
                    label += ': ';
                }
                if (context.parsed.x !== null) {
                    label += '₦' + context.parsed.x.toLocaleString();
                }
                return label;
            }
        }
     }
  },
  scales: {
      x: {
          ticks: {
              color: 'hsl(var(--muted-foreground))',
              callback: function(value) {
                  return '₦' + (Number(value)/1000000).toFixed(0) + 'M'; // Display in millions
              },
              font: { size: 10 }
          },
          grid: {
              color: 'hsl(var(--border) / 0.3)',
          },
          title: {
            display: true,
            text: 'Sales Revenue (NGN)',
            color: 'hsl(var(--muted-foreground))',
            font: {size: 10}
          }
      },
      y: {
          ticks: {
              color: 'hsl(var(--muted-foreground))',
              font: { size: 10 }
          },
           grid: {
               color: 'hsl(var(--border) / 0.1)', // Very light grid for y-axis
           }
      }
  }
};

export default function SalesByLocationChart() {
  const { salesByLocation } = kpiMockData;

  const data = {
    labels: salesByLocation.map(item => item.location),
    datasets: [
      {
        label: 'Sales Revenue',
        data: salesByLocation.map(item => item.sales),
        backgroundColor: 'hsl(var(--chart-2))', // Use a theme chart color
        borderColor: 'hsl(var(--chart-2))',
        borderWidth: 1,
        borderRadius: 4,
        barThickness: 12,
      },
    ],
  };

  return (
    <div className="relative h-[300px] sm:h-full"> {/* Ensure parent has height */}
        <Bar options={options} data={data} />
    </div>
  );
}
