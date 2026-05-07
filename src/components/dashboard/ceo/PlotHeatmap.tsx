
'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMapMarkedAlt, faFire } from '@fortawesome/free-solid-svg-icons';
import { kpiMockData } from '@/lib/mock-data';

// Simplified mock heatmap display
export default function PlotHeatmap() {
  const { heatmapData } = kpiMockData;

  const maxDemand = Math.max(...heatmapData.map(d => d.demandRating), 1);

  return (
    <Card className="shadow-lg h-full flex flex-col">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold flex items-center">
          <FontAwesomeIcon icon={faMapMarkedAlt} className="mr-2 text-primary" />
          Estate Activity Map
        </CardTitle>
        <CardDescription className="text-xs">Sales activity and demand across key estates.</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex items-center justify-center p-3 sm:p-4 bg-accent/30 dark:bg-accent/10 rounded-b-md">
        <TooltipProvider>
          <div className="relative w-full max-w-lg aspect-[16/10] bg-gray-200 dark:bg-gray-700 rounded-md overflow-hidden">
            <img src="https://placehold.co/600x375.png?text=Mock+Abuja+Map+Outline" alt="Mock Abuja Map" className="absolute inset-0 w-full h-full object-cover opacity-20 dark:opacity-10" data-ai-hint="abuja map outline"/>

            {heatmapData.map((estate, index) => {
              const positions = [ // Relative positions for a generic map
                { top: '25%', left: '30%' }, { top: '55%', left: '65%' }, { top: '40%', left: '80%' },
                { top: '70%', left: '20%' }, { top: '60%', left: '45%' }
              ];
              const pos = positions[index % positions.length];
              const intensity = Math.max(0.1, estate.demandRating / maxDemand); // Ensure some visibility

              return (
                <Tooltip key={estate.estate} delayDuration={50}>
                  <TooltipTrigger asChild>
                    <div
                      className="absolute w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center cursor-pointer transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 hover:scale-110"
                      style={{
                        top: pos.top,
                        left: pos.left,
                        backgroundColor: `hsla(var(--primary-hsl), ${0.2 + intensity * 0.7})`,
                        boxShadow: `0 0 ${intensity * 12}px hsla(var(--primary-hsl), ${0.4 + intensity * 0.5})`,
                      }}
                      aria-label={`Activity for ${estate.estate}`}
                    >
                      <FontAwesomeIcon icon={faFire} className="h-3 w-3 sm:h-4 sm:w-4 text-white" style={{ opacity: 0.5 + intensity * 0.5 }}/>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent className="bg-popover text-popover-foreground border-border shadow-xl p-2.5 rounded-lg text-xs">
                    <p className="font-bold text-sm text-primary">{estate.estate}</p>
                    <p>Plots Sold: {estate.plotsSold}</p>
                    <p>Avg. Time to Close: {estate.avgTimeToClose} days</p>
                    <p>Demand Rating: {estate.demandRating}/5</p>
                  </TooltipContent>
                </Tooltip>
              );
            })}
             <p className="absolute bottom-2 right-2 text-xs text-muted-foreground/70 italic select-none">Mock Heatmap Visualization</p>
          </div>
        </TooltipProvider>
      </CardContent>
    </Card>
  );
}
