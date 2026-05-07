
'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowTrendUp, faChartPie, faPercentage } from '@fortawesome/free-solid-svg-icons';
import { kpiMockData } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';

export default function RevenueForecastWidget() {
  const { dealsInProgress, expectedAmount, avgDealCloseRate, forecastConfidence } = kpiMockData.pipelineProjection;

  const progressPercentage = (dealsInProgress / (dealsInProgress + 10 + Math.random()*5)) * 100; // Mocked progress

  const confidenceColor = {
    High: 'bg-green-500 text-green-50 dark:bg-green-700 dark:text-green-100',
    Medium: 'bg-yellow-500 text-yellow-50 dark:bg-yellow-700 dark:text-yellow-100',
    Low: 'bg-red-500 text-red-50 dark:bg-red-700 dark:text-red-100',
  };

  return (
    <Card className="shadow-lg">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold flex items-center">
          <FontAwesomeIcon icon={faArrowTrendUp} className="mr-2 text-primary" />
          Pipeline Projection
        </CardTitle>
        <CardDescription className="text-xs">Forecast based on current deals and historical data.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3 sm:space-y-4 pt-2">
        <div>
          <div className="flex justify-between items-baseline mb-1">
            <span className="text-xs sm:text-sm font-medium text-muted-foreground">Deals in Progress: {dealsInProgress}</span>
            <span className="text-base sm:text-lg font-bold text-primary">₦{expectedAmount.toLocaleString()}</span>
          </div>
          <Progress value={progressPercentage} className="h-2 sm:h-2.5" indicatorClassName="bg-primary" />
          <p className="text-xs text-muted-foreground mt-1 text-right">Expected from current pipeline</p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-sm">
          <div className="p-2.5 sm:p-3 bg-accent/50 dark:bg-accent/20 rounded-md">
            <p className="text-xs text-muted-foreground flex items-center mb-0.5">
              <FontAwesomeIcon icon={faPercentage} className="mr-1.5 h-3 w-3" /> Avg. Close Rate
            </p>
            <p className="font-semibold text-sm sm:text-base text-foreground">{avgDealCloseRate}%</p>
          </div>
          <div className="p-2.5 sm:p-3 bg-accent/50 dark:bg-accent/20 rounded-md">
            <p className="text-xs text-muted-foreground mb-0.5">Forecast Confidence</p>
            <Badge className={`mt-0.5 text-xs px-1.5 py-0.5 sm:px-2 ${confidenceColor[forecastConfidence]}`}>{forecastConfidence}</Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
