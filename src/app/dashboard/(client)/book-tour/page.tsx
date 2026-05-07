
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CalendarShadcn as Calendar } from "@/components/ui/calendar-shadcn"; // Use renamed ShadCN UI Calendar
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from '@/components/ui/label';
import { agentsMockData } from '@/lib/mock-data'; // Use mock agent data
import { useToast } from "@/hooks/use-toast"; // Correct hook import
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCalendarCheck } from '@fortawesome/free-solid-svg-icons';
import { format } from 'date-fns';

export default function BookTourPage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedAgent, setSelectedAgent] = useState<string | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleBooking = (e: React.FormEvent) => { 
      e.preventDefault();
      setIsLoading(true);

      if (!selectedDate || !selectedAgent) {
          toast({
              title: "Booking Failed",
              description: "Please select a date and an agent.",
              variant: "destructive",
          });
          setIsLoading(false);
          return;
      }

      // Simulate API call
      console.log("Booking tour request:", {
          date: format(selectedDate, 'yyyy-MM-dd'),
          agentId: selectedAgent,
      });

      setTimeout(() => {
          toast({
              title: "Tour Booked (Mock)",
              description: `Tour scheduled with Agent ${agentsMockData.find(a => a.id === selectedAgent)?.name || ''} on ${format(selectedDate, 'PPP')}.`,
          });
          // Reset form
          setSelectedDate(undefined);
          setSelectedAgent(undefined);
          setIsLoading(false);
      }, 1500);
  };


  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Book a Property Tour</CardTitle>
          <CardDescription>Schedule a visit to see available plots with one of our agents.</CardDescription>
        </CardHeader>
        <CardContent>
           <form onSubmit={handleBooking} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Calendar Selection */}
               <div className="space-y-4">
                   <Label className="font-semibold">Select a Date</Label>
                   <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={setSelectedDate}
                        className="rounded-md border"
                        disabled={(date) => date < new Date(new Date().setHours(0,0,0,0))} // Disable past dates
                    />
                    {selectedDate && (
                        <p className="text-sm text-muted-foreground">Selected: {format(selectedDate, 'PPP')}</p>
                    )}
               </div>

                {/* Agent Selection & Submit */}
               <div className="space-y-6">
                   <div className="space-y-2">
                       <Label htmlFor="agent-select" className="font-semibold">Choose an Agent</Label>
                        <Select value={selectedAgent} onValueChange={setSelectedAgent} disabled={isLoading}>
                            <SelectTrigger id="agent-select">
                                <SelectValue placeholder="Select an available agent" />
                            </SelectTrigger>
                            <SelectContent>
                                {agentsMockData.filter(a => a.status === 'Online' || a.status === 'Busy').map(agent => ( // Example: Show only Online/Busy agents
                                    <SelectItem key={agent.id} value={agent.id}>
                                        {agent.name} ({agent.designation}) - Status: {agent.status}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                   </div>

                    {/* Maybe add Plot selection if applicable? */}
                   {/* <div className="space-y-2"> ... Plot selection ... </div> */}

                   <Button type="submit" className="w-full" disabled={isLoading || !selectedDate || !selectedAgent}>
                       {isLoading ? 'Requesting Tour...' : (
                           <>
                               <FontAwesomeIcon icon={faCalendarCheck} className="mr-2 h-4 w-4" />
                               Confirm Tour Booking
                           </>
                       )}
                   </Button>
               </div>
           </form>
        </CardContent>
      </Card>
    </div>
  );
}
