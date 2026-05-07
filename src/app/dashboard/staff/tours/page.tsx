'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarPlus, faFilter } from "@fortawesome/free-solid-svg-icons";
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css'; // Default styling needed
import { toursMockData, agentsMockData, TourBooking } from '@/lib/mock-data'; // Use mock data
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import Link from 'next/link';

type ValuePiece = Date | null;
type Value = ValuePiece | [ValuePiece, ValuePiece];

// Mock logged-in staff member ID
const currentStaffId = 'agent_1'; // Example: Amina Agent

export default function StaffToursPage() {
    const [value, onChange] = useState<Value>(new Date());
    const [filterAgentId, setFilterAgentId] = useState<string | 'all'>(currentStaffId); // Default to own tours

    // Memoize bookings map for performance
    const bookingsByDate = useMemo(() => {
        const map = new Map<string, TourBooking[]>();
        toursMockData.forEach(booking => {
            if (filterAgentId === 'all' || booking.agentId === filterAgentId) {
                const dateString = booking.date.toDateString();
                if (!map.has(dateString)) {
                    map.set(dateString, []);
                }
                map.get(dateString)?.push(booking);
            }
        });
        return map;
    }, [filterAgentId]); // Recompute only when filter changes

    const getAgentName = (agentId: string) => {
        return agentsMockData.find(a => a.id === agentId)?.name || 'Unknown Agent';
    };

     // Function to render content within calendar tiles
     const tileContent = ({ date, view }: { date: Date; view: string }) => {
        if (view === 'month') {
            const dateString = date.toDateString();
            const bookings = bookingsByDate.get(dateString);
            if (bookings && bookings.length > 0) {
                // Show a dot or count as an indicator
                return (<div className="h-1.5 w-1.5 bg-primary rounded-full mx-auto mt-1"></div>);
                // Or display count:
                // return <Badge variant="secondary" className="text-[10px] absolute bottom-0.5 right-0.5 p-0.5 h-4 min-w-[1rem] flex items-center justify-center">{bookings.length}</Badge>;
            }
        }
        return null;
    };

     // Get bookings for the selected date
    const selectedDate = Array.isArray(value) ? null : value;
    const selectedBookings = selectedDate ? bookingsByDate.get(selectedDate.toDateString()) || [] : [];


    return (
        <div className="space-y-6">
            <Card>
                <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                     <div>
                        <CardTitle>Tours &amp; Bookings Calendar</CardTitle>
                        <CardDescription>Manage your schedule and view team appointments.</CardDescription>
                     </div>
                     <div className="flex items-center gap-2 w-full sm:w-auto">
                        {/* Agent Filter (Example - Needs Select component) */}
                         {/* <Select value={filterAgentId} onValueChange={setFilterAgentId}> ... </Select> */}
                         <Button variant="outline"><FontAwesomeIcon icon={faFilter} className="mr-2"/> Filter (All)</Button> {/* Mock Filter */}
                          <Link href="/dashboard/staff/tours/schedule">
                            <Button><FontAwesomeIcon icon={faCalendarPlus} className="mr-2"/> Schedule Tour</Button>
                         </Link>
                     </div>
                </CardHeader>
                <CardContent className="flex flex-col md:flex-row gap-6">
                    {/* Calendar View */}
                    <div className="mx-auto md:mx-0">
                         <Calendar
                            onChange={onChange}
                            value={value}
                            tileContent={tileContent}
                            className="rounded-md border shadow-sm !border-border bg-card text-card-foreground"
                        />
                    </div>

                    {/* Selected Date Details */}
                    <div className="flex-1 bg-muted/30 rounded-md p-4 min-h-[300px] max-h-[500px] overflow-y-auto">
                         <h3 className="font-semibold mb-3 text-lg">
                             {selectedDate ? `Bookings for ${format(selectedDate, 'PPP')}` : 'Select a date'}
                        </h3>
                        {selectedDate && selectedBookings.length > 0 ? (
                            <ul className="space-y-3">
                                {selectedBookings.map(booking => (
                                <li key={booking.id} className="text-sm p-3 border rounded-md bg-background shadow-sm">
                                    <p className="font-medium">{format(booking.date, 'p')} - {booking.clientName}</p>
                                    <p className="text-muted-foreground text-xs">Plot: {booking.plotId} | Agent: {getAgentName(booking.agentId)}</p>
                                    {/* Add actions like Edit/Cancel */}
                                </li>
                                ))}
                            </ul>
                        ) : selectedDate ? (
                            <p className="text-sm text-muted-foreground mt-4 text-center">No bookings scheduled for this date.</p>
                        ) : (
                             <p className="text-sm text-muted-foreground mt-4 text-center">Select a date on the calendar to view bookings.</p>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}