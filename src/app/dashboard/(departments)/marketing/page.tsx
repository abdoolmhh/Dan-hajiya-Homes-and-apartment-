
'use client';

import React from 'react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faInbox, faChartLine, faBullhorn, faUsersCog, faArrowTrendUp } from '@fortawesome/free-solid-svg-icons';
import { mockCampaignPerformance, mockMarketingSegments, MarketingSegment } from '@/lib/mock-data';
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import Link from 'next/link';

export default function MarketingDashboardPage() {

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><FontAwesomeIcon icon={faInbox} /> Recent Leads</CardTitle>
            <CardDescription>New leads captured this week.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{mockCampaignPerformance.totalLeadsThisWeek}</div>
            <Link href="/dashboard/marketing/leads" className="text-sm text-primary hover:underline">View All Leads &rarr;</Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><FontAwesomeIcon icon={faChartLine} /> Top Performing Page</CardTitle>
            <CardDescription>Landing page with most leads.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-xl font-semibold">{mockCampaignPerformance.topPerformingPage}</div>
            <div className="text-sm text-muted-foreground">Avg. Email Open Rate: {mockCampaignPerformance.avgEmailOpenRate}%</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><FontAwesomeIcon icon={faBullhorn} /> Top Segment</CardTitle>
            <CardDescription>Client segment with highest engagement.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-xl font-semibold">{mockCampaignPerformance.topTagSegment}</div>
            <div className="text-sm text-muted-foreground">Email Marketing</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><FontAwesomeIcon icon={faArrowTrendUp} /> Conversion Rate</CardTitle>
            <CardDescription>Overall lead to client conversion rate.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">12.5%</div>
            <div className="text-sm text-muted-foreground">Compared to last quarter</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><FontAwesomeIcon icon={faUsersCog} /> Client Segments</CardTitle>
          <CardDescription>Explore and manage marketing segments.</CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {mockMarketingSegments.map((segment: MarketingSegment) => (
              <AccordionItem value={segment.id} key={segment.id}>
                <AccordionTrigger className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-2">
                    {segment.icon && <FontAwesomeIcon icon={segment.icon} className="h-4 w-4"/>}
                    {segment.name}
                  </div>
                  <Badge variant="secondary">{segment.clientCount} Clients</Badge>
                </AccordionTrigger>
                <AccordionContent>
                  <p>{segment.description}</p>
                  <p className="text-sm text-muted-foreground mt-2">Criteria: {segment.criteriaSummary}</p>
                  <Button variant="link" size="sm" asChild>
                      <Link href={`/dashboard/marketing/leads?segment=${segment.filterTag}`}>View Leads ({segment.clientCount})</Link>
                  </Button>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
