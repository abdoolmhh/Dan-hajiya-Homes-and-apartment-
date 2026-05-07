
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import KPIWidgets from '@/components/dashboard/ceo/KPIWidgets';
import AgentLeaderboard from '@/components/dashboard/ceo/AgentLeaderboard';
import PlotHeatmap from '@/components/dashboard/ceo/PlotHeatmap';
import RevenueForecastWidget from '@/components/dashboard/ceo/RevenueForecastWidget';
import EstateFilterToggle from '@/components/dashboard/ceo/EstateFilterToggle';
import TourCalendarSnapshot from '@/components/dashboard/ceo/TourCalendarSnapshot';
import StaffStatusPanel from '@/components/dashboard/ceo/StaffStatusPanel';
import RealTimeAlerts from '@/components/dashboard/ceo/RealTimeAlerts';
import CeoActivityFeed from '@/components/dashboard/ceo/CeoActivityFeed';
import CeoQuickActions from '@/components/dashboard/ceo/CeoQuickActions';
import { useState } from "react";
import { kpiMockData } from "@/lib/mock-data"; // To get estate names for filter

export default function CeoDashboardPage() {
  const [selectedEstate, setSelectedEstate] = useState<string | 'all'>('all');

  const handleEstateFilterChange = (estate: string | 'all') => {
    setSelectedEstate(estate);
    console.log("CEO Dashboard filtered by estate (mock):", estate);
    // In a real application, this would trigger data refetching or filtering for all components
  };

  return (
    <div className="space-y-6 md:space-y-8 p-1 md:p-0"> {/* Added padding for small screens */}
      {/* Top Row: KPIs and Estate Filter */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4 md:mb-6">
        <h1 className="text-xl sm:text-2xl font-bold text-foreground">Welcome Jagoran Mambila</h1>
        <EstateFilterToggle
          estates={kpiMockData.estateNames || []}
          selectedEstate={selectedEstate}
          onFilterChange={handleEstateFilterChange}
        />
      </div>

      <KPIWidgets />

      {/* Main Content Area - Responsive Grid */}
      {/* Using a more explicit grid for 3 columns on lg, 2 on md, 1 on sm */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">

        {/* Column 1: Span 2 on lg, 1 on md */}
        <div className="lg:col-span-2 md:col-span-1 space-y-6 md:space-y-8">
          <PlotHeatmap />
          <RevenueForecastWidget />
        </div>

        {/* Column 2: Span 1 on lg, 1 on md */}
        <div className="md:col-span-1 space-y-6 md:space-y-8">
          <AgentLeaderboard />
          <TourCalendarSnapshot />
        </div>

        {/* Column 3: Span full on lg (new row), span 2 on md (new row), span 1 on sm */}
        <div className="lg:col-span-3 md:col-span-2 space-y-6 md:space-y-8">
           <CeoActivityFeed />
        </div>
        
        {/* Column 4 & 5 (will be part of the 3-col layout flow) */}
        <div className="md:col-span-1 space-y-6 md:space-y-8">
           <StaffStatusPanel />
        </div>
        <div className="md:col-span-1 space-y-6 md:space-y-8">
           <RealTimeAlerts />
        </div>
        <div className="md:col-span-1 space-y-6 md:space-y-8">
           <CeoQuickActions />
        </div>
      </div>
    </div>
  );
}

