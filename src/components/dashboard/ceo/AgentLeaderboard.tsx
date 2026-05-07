
'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faComment, faUserCircle, faStar, faChartSimple } from '@fortawesome/free-solid-svg-icons';
import { agentsMockData, Agent } from '@/lib/mock-data';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';

const getStatusColorClass = (status: Agent['status']) => {
  switch (status) {
    case 'Online': return 'bg-green-500';
    case 'Offline': return 'bg-gray-400';
    case 'Busy': return 'bg-yellow-500';
    default: return 'bg-gray-400';
  }
};

export default function AgentLeaderboard() {
  const topAgents = [...agentsMockData]
    .sort((a, b) => (b.totalSalesValue || 0) - (a.totalSalesValue || 0))
    .slice(0, 5);

  return (
    <Card className="shadow-lg h-full flex flex-col">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold flex items-center">
          <FontAwesomeIcon icon={faStar} className="mr-2 text-yellow-400" />
          Agent Leaderboard
        </CardTitle>
        <CardDescription className="text-xs">Top 5 agents by sales performance.</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow p-0 overflow-hidden">
        <ScrollArea className="h-[280px] sm:h-[320px] px-4 py-2"> {/* Adjusted height */}
          <div className="space-y-2.5">
            {topAgents.map((agent, index) => (
              <div key={agent.id} className="flex items-center justify-between p-2.5 rounded-md bg-accent/50 hover:bg-accent/70 transition-colors dark:bg-accent/20 dark:hover:bg-accent/30">
                <div className="flex items-center gap-2.5">
                  <span className="font-medium text-xs text-muted-foreground w-5 text-center">{index + 1}.</span>
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={agent.avatarUrl} alt={agent.name} data-ai-hint="agent avatar"/>
                    <AvatarFallback>{agent.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-xs sm:text-sm font-medium text-foreground truncate max-w-[100px] sm:max-w-[120px]" title={agent.name}>{agent.name}</p>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <span className={cn("mr-1 h-1.5 w-1.5 rounded-full", getStatusColorClass(agent.status))} />
                      {agent.status}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs sm:text-sm font-semibold text-primary">₦{(agent.totalSalesValue || 0).toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">Eff: {agent.efficiencyScore || 0}%</p>
                </div>
                <Link href={`/dashboard/chat?partnerId=${agent.id}&currentUserSource=ceo`} passHref>
                  <Button variant="ghost" size="icon" className="h-7 w-7 sm:h-8 sm:w-8" title={`Message ${agent.name}`}>
                    <FontAwesomeIcon icon={faComment} className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-primary" />
                  </Button>
                </Link>
              </div>
            ))}
            {agentsMockData.length === 0 && <p className="text-sm text-muted-foreground text-center py-4">No agent data available.</p>}
          </div>
        </ScrollArea>
      </CardContent>
       <div className="p-3 border-t mt-auto">
         <Link href="/dashboard/ceo/agents" passHref>
            <Button variant="outline" size="sm" className="w-full text-xs">View All Agents</Button>
         </Link>
       </div>
    </Card>
  );
}
