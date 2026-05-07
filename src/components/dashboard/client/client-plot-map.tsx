'use client';

import React from 'react';
import { plotsMockData, PlotStatus, Plot } from '@/lib/mock-data'; // Assuming general plot data is available
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface ClientPlotMapProps {
  ownedPlotIds: string[]; // IDs of plots owned by the client
}

// Define colors using theme variables
const plotOwnedColor = 'hsl(var(--primary))'; // Primary color for owned plots (e.g., Green)
const plotMutedColor = 'hsl(var(--muted) / 0.5)'; // Muted color (e.g., Grey with some transparency)
const plotOwnedStrokeColor = 'hsl(var(--accent))'; // Accent color for owned border (e.g., Gold)
const plotDefaultStrokeColor = 'hsl(var(--border))'; // Default border color

// SVG layout constants
const SVG_WIDTH = 500;
const SVG_HEIGHT = 300;
const PLOT_SIZE = 20;

const calculatePlotPosition = (index: number, totalPlots: number) => {
    // Basic grid layout, ensure plots fit within viewBox
    const plotsPerRow = Math.floor((SVG_WIDTH - 20) / (PLOT_SIZE + 5)); // Account for padding
    const row = Math.floor(index / plotsPerRow);
    const col = index % plotsPerRow;
    const x = col * (PLOT_SIZE + 5) + 10; // Start plots 10px from left
    const y = row * (PLOT_SIZE + 5) + 10; // Start plots 10px from top
    return { x, y };
};

export default function ClientPlotMap({ ownedPlotIds }: ClientPlotMapProps) {
  const totalPlots = plotsMockData.length;

  const getPlotFillColor = (plot: Plot): string => {
      if (ownedPlotIds.includes(plot.id)) {
          return plotOwnedColor; // Highlight owned plot
      }
      return plotMutedColor; // Mute other plots
  };

  return (
    // Ensure the container allows the SVG to be visible and scrollable if necessary
    <div className="h-full w-full overflow-auto p-2 bg-background rounded-md border">
         <TooltipProvider>
           <svg
                width="100%"
                height="100%"
                viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
                preserveAspectRatio="xMidYMid meet" // Ensures aspect ratio is maintained
            >
             {plotsMockData.map((plot, index) => {
               const { x, y } = calculatePlotPosition(index, totalPlots);
               const isOwned = ownedPlotIds.includes(plot.id);
               const fillColor = getPlotFillColor(plot);

               return (
                 <Tooltip key={plot.id} delayDuration={100}>
                   <TooltipTrigger asChild>
                     <rect
                       x={x}
                       y={y}
                       width={PLOT_SIZE}
                       height={PLOT_SIZE}
                       fill={fillColor}
                       className={`cursor-pointer hover:opacity-80 transition-opacity`}
                       stroke={isOwned ? plotOwnedStrokeColor : plotDefaultStrokeColor}
                       strokeWidth={isOwned ? "1.5" : "1"} // Highlight border if owned
                       rx="2" // Slightly rounded corners
                       ry="2"
                     />
                   </TooltipTrigger>
                   <TooltipContent>
                      <p className="font-semibold">Plot ID: {plot.id} {isOwned && '(Owned)'}</p>
                      <p>Zone: {plot.zone}</p>
                      <p>Size: {plot.size} sqm</p>
                      {!isOwned && <p>Status: <span className="capitalize">{plot.status}</span></p>}
                   </TooltipContent>
                 </Tooltip>
               );
             })}
               {/* Add Zone labels or other elements if needed */}
               <text x="10" y={SVG_HEIGHT - 5} fontSize="10" fill="hsl(var(--muted-foreground))" className="select-none">Zone A</text>
               <text x={SVG_WIDTH / 2} y={SVG_HEIGHT - 5} fontSize="10" fill="hsl(var(--muted-foreground))" textAnchor='middle' className="select-none">Zone B</text>
               {/* Add more zones based on layout */}
           </svg>
         </TooltipProvider>
       </div>
  );
}
