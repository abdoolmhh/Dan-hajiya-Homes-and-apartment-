
'use client';

import React, { useState } from 'react';
import Link from 'next/link'; // Import Link
import { agentsMockData, Agent, AgentStatus } from '@/lib/mock-data';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from '@/components/ui/badge';
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faComment, faPhone } from '@fortawesome/free-solid-svg-icons';
import AgentProfileModal from './AgentProfileModal';

const statusColors: Record<AgentStatus, string> = {
  Online: 'text-green-500',
  Offline: 'text-gray-500',
  Busy: 'text-yellow-500',
};

export default function AgentList() {
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAgentClick = (agent: Agent) => {
    setSelectedAgent(agent);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedAgent(null);
  };


  return (
    <div className="space-y-4">
      {agentsMockData.map(agent => (
        <div key={agent.id} className="flex items-center justify-between p-3 border rounded-md hover:bg-muted/50 transition-colors">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <Avatar>
              <AvatarImage src={agent.avatarUrl} alt={agent.name} />
              <AvatarFallback>{agent.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <button
                className="font-semibold text-left truncate hover:underline"
                 onClick={() => handleAgentClick(agent)}
                title={`View ${agent.name}'s profile`}
                >
                 {agent.name}
               </button>
              <div className="flex items-center text-xs text-muted-foreground">
                <span className={`mr-1.5 h-2 w-2 rounded-full ${
                  agent.status === 'Online' ? 'bg-green-500' : agent.status === 'Busy' ? 'bg-yellow-500' : 'bg-gray-500'
                }`} />
                {agent.status} - <span className="ml-1 truncate">{agent.designation}</span>
              </div>
               <div className="text-xs mt-1">
                 <Badge variant="secondary" className="mr-2">Sales: {agent.completedSales}</Badge>
                 <Badge variant="outline">Appts: {agent.upcomingAppointments}</Badge>
               </div>
            </div>
          </div>
          <div className="flex gap-1 ml-2">
            <Link href={`/dashboard/chat?partnerId=${agent.id}&currentUserSource=ceo`} passHref>
              <Button variant="outline" size="icon" className="h-7 w-7" asChild>
                <div> {/* Wrapping div for asChild to work correctly with FontAwesomeIcon */}
                  <FontAwesomeIcon icon={faComment} className="h-4 w-4" />
                  <span className="sr-only">Message {agent.name}</span>
                </div>
              </Button>
            </Link>
            <Button variant="outline" size="icon" className="h-7 w-7">
               <FontAwesomeIcon icon={faPhone} className="h-4 w-4" />
              <span className="sr-only">Call {agent.name}</span>
            </Button>
          </div>
        </div>
      ))}

       {selectedAgent && (
        <AgentProfileModal
          agent={selectedAgent}
          isOpen={isModalOpen}
          onClose={closeModal}
        />
      )}
    </div>
  );
}
