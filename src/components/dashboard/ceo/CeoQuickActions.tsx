
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPaperPlane, faTasks, faPhoneAlt, faUserEdit, faToolbox } from '@fortawesome/free-solid-svg-icons';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { agentsMockData } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';

type ActionType = 'sendDirective' | 'assignPriority' | 'scheduleCall' | 'flagAgent';

export default function CeoQuickActions() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentAction, setCurrentAction] = useState<ActionType | null>(null);
  const [modalInput, setModalInput] = useState('');
  const [selectedAgentId, setSelectedAgentId] = useState('');
  const { toast } = useToast();

  const openModal = (action: ActionType) => {
    setCurrentAction(action);
    setIsModalOpen(true);
    setModalInput('');
    setSelectedAgentId('');
  };

  const handleModalSubmit = () => {
    toast({
      title: "Action Initiated (Mock)",
      description: `"${currentAction}" action submitted. Details: ${modalInput || 'N/A'} ${selectedAgentId ? 'for Agent: ' + agentsMockData.find(a=>a.id === selectedAgentId)?.name : ''}.`,
    });
    setIsModalOpen(false);
  };

  const getModalContent = () => {
    switch (currentAction) {
      case 'sendDirective':
        return (
          <>
            <DialogTitle>Send Directive to Marketing</DialogTitle>
            <DialogDescription>Compose a brief directive.</DialogDescription>
            <div className="py-4">
              <Label htmlFor="directive-message">Message</Label>
              <Textarea id="directive-message" value={modalInput} onChange={(e) => setModalInput(e.target.value)} placeholder="e.g., Focus on Katampe luxury listings this week." />
            </div>
          </>
        );
      case 'assignPriority':
        return (
          <>
            <DialogTitle>Assign Tour Priority</DialogTitle>
            <DialogDescription>Select a tour or lead to mark as high priority.</DialogDescription>
             <div className="py-4">
              <Label htmlFor="priority-item">Tour ID or Lead Name</Label>
              <Textarea id="priority-item" value={modalInput} onChange={(e) => setModalInput(e.target.value)} placeholder="Enter Tour ID or Lead Name" />
            </div>
          </>
        );
      case 'scheduleCall':
        return (
          <>
            <DialogTitle>Schedule Executive Call</DialogTitle>
            <DialogDescription>Set up a call with a key stakeholder or agent.</DialogDescription>
            <div className="py-4 space-y-2">
              <Label htmlFor="call-details">Call Subject/Participant</Label>
              <Textarea id="call-details" value={modalInput} onChange={(e) => setModalInput(e.target.value)} placeholder="e.g., Call with Mr. Adebayo (UK Investor)" />
              <Label htmlFor="call-agent">Assign Agent (Optional)</Label>
              <Select value={selectedAgentId} onValueChange={setSelectedAgentId}>
                  <SelectTrigger><SelectValue placeholder="Select agent"/></SelectTrigger>
                  <SelectContent>
                      {agentsMockData.map(agent => <SelectItem key={agent.id} value={agent.id}>{agent.name}</SelectItem>)}
                  </SelectContent>
              </Select>
            </div>
          </>
        );
      case 'flagAgent':
        return (
          <>
            <DialogTitle>Flag Agent for Review</DialogTitle>
            <DialogDescription>Select an agent and provide a reason for review.</DialogDescription>
            <div className="py-4 space-y-2">
              <Label htmlFor="flag-agent-select">Agent</Label>
              <Select value={selectedAgentId} onValueChange={setSelectedAgentId}>
                  <SelectTrigger id="flag-agent-select"><SelectValue placeholder="Select agent to flag"/></SelectTrigger>
                  <SelectContent>
                      {agentsMockData.map(agent => <SelectItem key={agent.id} value={agent.id}>{agent.name}</SelectItem>)}
                  </SelectContent>
              </Select>
              <Label htmlFor="flag-reason">Reason for Review</Label>
              <Textarea id="flag-reason" value={modalInput} onChange={(e) => setModalInput(e.target.value)} placeholder="Briefly state the reason..." />
            </div>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <Card className="shadow-lg">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-semibold flex items-center">
            <FontAwesomeIcon icon={faToolbox} className="mr-2 text-primary" />
            CEO Quick Actions
          </CardTitle>
          <CardDescription className="text-xs">Execute common tasks with a single click.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-2 sm:gap-3 pt-2">
          <Button variant="outline" size="sm" className="text-xs sm:text-sm" onClick={() => openModal('sendDirective')}>
            <FontAwesomeIcon icon={faPaperPlane} className="mr-1.5 sm:mr-2 h-3.5 w-3.5" /> Send Directive
          </Button>
          <Button variant="outline" size="sm" className="text-xs sm:text-sm" onClick={() => openModal('assignPriority')}>
            <FontAwesomeIcon icon={faTasks} className="mr-1.5 sm:mr-2 h-3.5 w-3.5" /> Assign Priority
          </Button>
          <Button variant="outline" size="sm" className="text-xs sm:text-sm" onClick={() => openModal('scheduleCall')}>
            <FontAwesomeIcon icon={faPhoneAlt} className="mr-1.5 sm:mr-2 h-3.5 w-3.5" /> Schedule Call
          </Button>
          <Button variant="destructive" size="sm" className="text-xs sm:text-sm bg-red-500 hover:bg-red-600 dark:bg-red-700 dark:hover:bg-red-800" onClick={() => openModal('flagAgent')}>
            <FontAwesomeIcon icon={faUserEdit} className="mr-1.5 sm:mr-2 h-3.5 w-3.5" /> Flag Agent
          </Button>
        </CardContent>
      </Card>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader className="text-left"> {/* Ensure header content is aligned left */}
            {getModalContent()}
          </DialogHeader>
          <DialogFooter className="mt-4">
            <DialogClose asChild><Button variant="outline" onClick={()=> setIsModalOpen(false)}>Cancel</Button></DialogClose>
            <Button onClick={handleModalSubmit} disabled={(currentAction === 'flagAgent' && !selectedAgentId) || (currentAction === 'sendDirective' && !modalInput.trim()) || (currentAction === 'assignPriority' && !modalInput.trim()) || (currentAction === 'scheduleCall' && !modalInput.trim())}>Submit Action</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
