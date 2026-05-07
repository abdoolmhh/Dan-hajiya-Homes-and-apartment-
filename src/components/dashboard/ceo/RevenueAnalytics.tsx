
'use client';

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
  ChartOptions,
  Filler // Import Filler for area fills
} from 'chart.js';
import { revenueMockData } from '@/lib/mock-data';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler // Register Filler
);

const options: ChartOptions<'line'> = {
  responsive: true,
  maintainAspectRatio: false, // Allow chart to fill container
  plugins: {
    legend: {
      position: 'top' as const,
       labels: {
           color: 'hsl(var(--muted-foreground))',
           font: { size: 10 }
       }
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
                if (context.parsed.y !== null) {
                    label += '₦' + (context.parsed.y * 1000000).toLocaleString(); // Multiply by 1M for display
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
              font: { size: 10 }
          },
          grid: {
              color: 'hsl(var(--border) / 0.3)', // Lighter grid lines
          }
      },
      y: {
          ticks: {
              color: 'hsl(var(--muted-foreground))',
              font: { size: 10 },
              callback: function(value) { // Display in millions
                  return '₦' + Number(value) + 'M';
              }
          },
           grid: {
               color: 'hsl(var(--border) / 0.3)', // Lighter grid lines
           },
           title: {
             display: true,
             text: 'Revenue (Millions of NGN)',
             color: 'hsl(var(--muted-foreground))',
             font: { size: 10 }
           }
      }
  }
};

export default function RevenueAnalytics() {
  const data = {
    labels: revenueMockData.labels,
    datasets: revenueMockData.datasets.map(ds => ({
        ...ds,
        fill: true, // Enable area fill
        pointBackgroundColor: ds.borderColor,
        pointBorderColor: 'hsl(var(--background))',
        pointHoverBackgroundColor: 'hsl(var(--background))',
        pointHoverBorderColor: ds.borderColor,
        pointRadius: 3,
        pointHoverRadius: 5,
    })),
  };

  // Wrap Line chart in a div that controls its height
  return (
    <div className="relative h-[250px] sm:h-[300px] md:h-[350px]">
      <Line options={options} data={data} />
    </div>
  );
}
