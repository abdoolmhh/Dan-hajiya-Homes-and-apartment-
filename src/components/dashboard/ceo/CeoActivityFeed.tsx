
'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHistory, faPhone, faCheckCircle, faEdit, faChartLine, faExclamationTriangle, faUserPlus } from '@fortawesome/free-solid-svg-icons';
import { ceoActivityFeedMockData } from '@/lib/mock-data';
import { formatDistanceToNow } from 'date-fns';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'; // For user icon

const actionIcons: Record<string, any> = { // Using 'any' for FontAwesomeIcon prop
  'Approved Price Adjustment': faEdit,
  'Scheduled Call': faPhone,
  'Assigned Agent': faUserPlus,
  'Reviewed Sales Report': faChartLine,
  'Alert Triggered': faExclamationTriangle,
  'Default': faCheckCircle,
};

export default function CeoActivityFeed() {
  return (
    <Card className="shadow-lg h-full flex flex-col">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold flex items-center">
          <FontAwesomeIcon icon={faHistory} className="mr-2 text-primary" />
          Executive Actions & Updates
        </CardTitle>
        <CardDescription className="text-xs">Recent decisions and system-generated updates.</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow p-0 overflow-hidden">
        <ScrollArea className="h-[300px] sm:h-[350px] md:h-[400px] px-4 py-2">
          {ceoActivityFeedMockData.length > 0 ? (
            <ul className="space-y-3.5">
              {ceoActivityFeedMockData.map(activity => {
                const Icon = actionIcons[activity.action] || actionIcons.Default;
                return (
                  <li key={activity.id} className="flex items-start gap-2.5 p-2.5 rounded-md bg-accent/30 dark:bg-accent/10 hover:bg-accent/50 dark:hover:bg-accent/20 transition-colors">
                    <div className="mt-0.5 flex-shrink-0 h-7 w-7 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center">
                      <FontAwesomeIcon icon={Icon} className="h-3.5 w-3.5 text-primary" />
                    </div>
                    <div className="flex-grow">
                      <p className="text-xs sm:text-sm font-medium text-foreground">
                        {activity.action}: <span className="font-normal text-muted-foreground">{activity.details}</span>
                      </p>
                      <p className="text-[10px] sm:text-xs text-muted-foreground/80">
                        {formatDistanceToNow(activity.timestamp, { addSuffix: true })} by {activity.user === 'CEO' ? <span className="font-medium text-primary/90">You</span> : <span className="font-medium text-muted-foreground">{activity.user}</span>}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground text-center py-10">No recent activity.</p>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
