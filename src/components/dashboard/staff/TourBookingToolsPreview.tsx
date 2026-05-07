'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarPlus, faEye } from "@fortawesome/free-solid-svg-icons";
import Link from 'next/link';
import { toursMockData, agentsMockData } from '@/lib/mock-data'; // Use mock data
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';

// Mock logged-in staff member ID
const currentStaffId = 'agent_1'; // Example: Amina Agent

export default function TourBookingToolsPreview() {
    // Filter tours assigned to the current staff member
    const upcomingTours = toursMockData
        .filter(tour => tour.agentId === currentStaffId && tour.date >= new Date())
        .sort((a, b) => a.date.getTime() - b.date.getTime())
        .slice(0, 3); // Show next 3 upcoming tours

    const getAgentName = (agentId: string) => {
        return agentsMockData.find(a => a.id === agentId)?.name || 'Unknown Agent';
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Tours &amp; Bookings</CardTitle>
                <CardDescription>Schedule new tours and view upcoming appointments.</CardDescription>
            </CardHeader>
            <CardContent>
                {/* Upcoming Tours Preview */}
                <div className="mb-4">
                    <h4 className="font-medium text-sm mb-2">Your Upcoming Tours</h4>
                    {upcomingTours.length > 0 ? (
                        <ul className="space-y-2">
                            {upcomingTours.map(tour => (
                                <li key={tour.id} className="text-xs p-2 border rounded-md bg-muted/30 flex justify-between items-center">
                                    <div>
                                        <p className="font-semibold">{format(tour.date, 'MMM d, p')} - {tour.clientName}</p>
                                        <p className="text-muted-foreground">Plot: {tour.plotId}</p>
                                    </div>
                                    {/* Optional: Add a status badge if tours have status */}
                                    {/* <Badge variant="secondary">Pending</Badge> */}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-xs text-muted-foreground italic">No upcoming tours scheduled.</p>
                    )}
                </div>

                 {/* Action Buttons */}
                 <div className="space-y-2">
                    <Link href="/dashboard/staff/tours/schedule"> {/* Link to full scheduling page */}
                        <Button className="w-full">
                            <FontAwesomeIcon icon={faCalendarPlus} className="mr-2" /> Schedule New Tour
                        </Button>
                    </Link>
                    <Link href="/dashboard/staff/tours"> {/* Link to full calendar/list */}
                        <Button variant="outline" className="w-full">
                            <FontAwesomeIcon icon={faEye} className="mr-2" /> View Full Calendar
                        </Button>
                    </Link>
                 </div>
            </CardContent>
        </Card>
    );
}
