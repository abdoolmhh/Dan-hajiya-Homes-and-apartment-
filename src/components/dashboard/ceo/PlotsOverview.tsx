
'use client';

import React from 'react';
import { plotsMockData, PlotStatusLegacy as PlotStatus, PlotLegacy as Plot } from '@/lib/mock-data'; // Use Legacy types
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

// Define colors for plot statuses using HSL theme variables (adjust based on blue theme)
const statusColors: Record<PlotStatus, string> = {
  available: 'hsl(var(--chart-1))', // Primary Blue
  sold: 'hsl(var(--destructive))', // Red
  reserved: 'hsl(var(--chart-4))', // Lighter Blue (accent-like)
};
const plotStrokeColor = 'hsl(var(--border))';

const SVG_WIDTH = 500;
const SVG_HEIGHT = 300;
const PLOT_SIZE = 18; // Slightly smaller for more plots
const PLOT_PADDING = 4;

const calculatePlotPosition = (index: number) => {
    const plotsPerRow = Math.floor((SVG_WIDTH - PLOT_PADDING * 2) / (PLOT_SIZE + PLOT_PADDING));
    const row = Math.floor(index / plotsPerRow);
    const col = index % plotsPerRow;
    const x = col * (PLOT_SIZE + PLOT_PADDING) + PLOT_PADDING * 2;
    const y = row * (PLOT_SIZE + PLOT_PADDING) + PLOT_PADDING * 2;
    return { x, y };
};

export default function PlotsOverview() {
  const totalPlots = plotsMockData.length;
  const availableCount = plotsMockData.filter(p => p.status === 'available').length;
  const soldCount = plotsMockData.filter(p => p.status === 'sold').length;
  const reservedCount = plotsMockData.filter(p => p.status === 'reserved').length;

  return (
    <div className="h-full flex flex-col bg-card text-card-foreground rounded-lg border">
       <div className="p-3 border-b border-border">
         <h3 className="font-semibold text-sm">Plot Status Overview</h3>
         <div className="flex flex-wrap justify-around items-center text-xs mt-1 gap-x-3 gap-y-1">
            <span className="flex items-center">
                <span className="mr-1.5 w-2.5 h-2.5 inline-block rounded-full border border-border" style={{ backgroundColor: statusColors.available }} />
                Available: {availableCount}
            </span>
            <span className="flex items-center">
                <span className="mr-1.5 w-2.5 h-2.5 inline-block rounded-full border border-border" style={{ backgroundColor: statusColors.sold }} />
                 Sold: {soldCount}
            </span>
            <span className="flex items-center">
                <span className="mr-1.5 w-2.5 h-2.5 inline-block rounded-full border border-border" style={{ backgroundColor: statusColors.reserved }} />
                 Reserved: {reservedCount}
            </span>
          </div>
       </div>
       <div className="flex-1 overflow-auto p-2">
         <TooltipProvider>
           <svg width="100%" height="100%" viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`} preserveAspectRatio="xMidYMid meet">
             {plotsMockData.map((plot, index) => {
               const { x, y } = calculatePlotPosition(index);
               return (
                 <Tooltip key={plot.id} delayDuration={100}>
                   <TooltipTrigger asChild>
                     <rect
                       x={x}
                       y={y}
                       width={PLOT_SIZE}
                       height={PLOT_SIZE}
                       fill={statusColors[plot.status]}
                       className="cursor-pointer hover:opacity-80 transition-opacity"
                       stroke={plotStrokeColor}
                       strokeWidth="0.5" // Thinner stroke
                       rx="1.5" // Slightly rounded corners
                       ry="1.5"
                     />
                   </TooltipTrigger>
                   <TooltipContent className="bg-popover text-popover-foreground p-2 text-xs rounded-md shadow-lg border">
                     <p className="font-semibold">Plot ID: {plot.id}</p>
                     <p>Status: <span className="capitalize">{plot.status}</span></p>
                     <p>Zone: {plot.zone}</p>
                     <p>Size: {plot.size} sqm</p>
                   </TooltipContent>
                 </Tooltip>
               );
             })}
             {/* Add Zone labels - adjust positioning based on actual layout */}
               <text x={SVG_WIDTH / 4} y={SVG_HEIGHT - PLOT_PADDING} fontSize="8" fill="hsl(var(--muted-foreground))" textAnchor='middle' className="select-none opacity-70">Zone A</text>
               <text x={SVG_WIDTH / 2} y={SVG_HEIGHT - PLOT_PADDING} fontSize="8" fill="hsl(var(--muted-foreground))" textAnchor='middle' className="select-none opacity-70">Zone B</text>
               <text x={SVG_WIDTH * 3/4} y={SVG_HEIGHT - PLOT_PADDING} fontSize="8" fill="hsl(var(--muted-foreground))" textAnchor='middle' className="select-none opacity-70">Zone C</text>
           </svg>
         </TooltipProvider>
       </div>
    </div>
  );
}
