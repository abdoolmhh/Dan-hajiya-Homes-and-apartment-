'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CalendarShadcn as Calendar } from "@/components/ui/calendar-shadcn"; // Use Shadcn Calendar
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCalendarPlus, faUser, faMapMarkerAlt, faClock, faCalendarDay } from '@fortawesome/free-solid-svg-icons';
import { format } from 'date-fns';
import { useRouter } from 'next/navigation'; // For redirection after booking

// Mock data (replace with actual fetching if needed)
const availablePlots = [
    { id: 'A-2', zone: 'A', size: 450 },
    { id: 'B-1', zone: 'B', size: 600 },
    { id: 'C-5', zone: 'C', size: 520 },
];
// Mock clients assigned to the current staff (replace with actual)
const assignedClients = [
    { id: 'c1', name: 'Musa Ahmed' },
    { id: 'c2', name: 'Fatima Bello' },
    { id: 'c3', name: 'Tunde Cole' },
];
// Mock current staff ID
const currentStaffId = 'agent_1';

export default function ScheduleTourPage() {
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
    const [selectedTime, setSelectedTime] = useState<string>('');
    const [selectedClientId, setSelectedClientId] = useState<string | undefined>(undefined);
    const [selectedPlotId, setSelectedPlotId] = useState<string | undefined>(undefined);
    const [notes, setNotes] = useState<string>('');
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();
    const router = useRouter();

    const handleScheduleTour = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        if (!selectedDate || !selectedTime || !selectedClientId || !selectedPlotId) {
            toast({
                title: "Scheduling Failed",
                description: "Please fill in all required fields (Date, Time, Client, Plot).",
                variant: "destructive",
            });
            setIsLoading(false);
            return;
        }

        // Combine date and time
        const [hours, minutes] = selectedTime.split(':');
        const combinedDateTime = new Date(selectedDate);
        combinedDateTime.setHours(parseInt(hours, 10), parseInt(minutes, 10), 0, 0);


        // Simulate API call for booking
        console.log("Scheduling tour request (mock):", {
            agentId: currentStaffId,
            clientId: selectedClientId,
            plotId: selectedPlotId,
            dateTime: combinedDateTime,
            notes: notes,
        });

        setTimeout(() => {
            toast({
                title: "Tour Scheduled (Mock)",
                description: `Tour for ${assignedClients.find(c=>c.id === selectedClientId)?.name} at Plot ${selectedPlotId} on ${format(combinedDateTime, 'PPP p')}.`,
            });
            // Reset form or redirect
            // setSelectedDate(undefined);
            // setSelectedTime('');
            // setSelectedClientId(undefined);
            // setSelectedPlotId(undefined);
            // setNotes('');
            setIsLoading(false);
            router.push('/dashboard/staff/tours'); // Redirect back to the calendar view
        }, 1500);
    };

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><FontAwesomeIcon icon={faCalendarPlus} /> Schedule New Tour</CardTitle>
                    <CardDescription>Book a property viewing appointment for a client.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleScheduleTour} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Date & Time Selection */}
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <Label className="font-semibold flex items-center gap-1"><FontAwesomeIcon icon={faCalendarDay}/> Select Date</Label>
                                <Calendar
                                    mode="single"
                                    selected={selectedDate}
                                    onSelect={setSelectedDate}
                                    className="rounded-md border p-0" // Adjust padding if needed
                                    disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))} // Disable past dates
                                />
                                {selectedDate && (
                                    <p className="text-sm text-muted-foreground">Selected: {format(selectedDate, 'PPP')}</p>
                                )}
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="time" className="font-semibold flex items-center gap-1"><FontAwesomeIcon icon={faClock}/> Select Time</Label>
                                <Input
                                    id="time"
                                    type="time"
                                    value={selectedTime}
                                    onChange={(e) => setSelectedTime(e.target.value)}
                                    required
                                    disabled={!selectedDate}
                                />
                            </div>
                        </div>

                        {/* Client, Plot, Notes Selection */}
                        <div className="space-y-6">
                             <div className="space-y-2">
                                <Label htmlFor="client-select" className="font-semibold flex items-center gap-1"><FontAwesomeIcon icon={faUser}/> Select Client</Label>
                                <Select value={selectedClientId} onValueChange={setSelectedClientId} required>
                                    <SelectTrigger id="client-select">
                                        <SelectValue placeholder="Choose a client" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {assignedClients.map(client => (
                                            <SelectItem key={client.id} value={client.id}>
                                                {client.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="plot-select" className="font-semibold flex items-center gap-1"><FontAwesomeIcon icon={faMapMarkerAlt}/> Select Plot</Label>
                                <Select value={selectedPlotId} onValueChange={setSelectedPlotId} required>
                                    <SelectTrigger id="plot-select">
                                        <SelectValue placeholder="Choose an available plot" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {availablePlots.map(plot => (
                                            <SelectItem key={plot.id} value={plot.id}>
                                                Plot {plot.id} (Zone {plot.zone}, {plot.size} sqm)
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="notes" className="font-semibold">Notes (Optional)</Label>
                                <Textarea
                                    id="notes"
                                    placeholder="Any specific instructions or reminders for the tour..."
                                    value={notes}
                                    onChange={(e) => setNotes(e.target.value)}
                                    rows={4}
                                />
                            </div>

                             <Button type="submit" className="w-full" disabled={isLoading}>
                                {isLoading ? 'Scheduling...' : 'Confirm Tour Booking'}
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
