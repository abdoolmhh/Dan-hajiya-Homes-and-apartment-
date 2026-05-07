'use client';

import React, { useState, useMemo } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css'; // Default styling
import { toursMockData, agentsMockData, TourBooking } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

type ValuePiece = Date | null;
type Value = ValuePiece | [ValuePiece, ValuePiece];

interface TourCalendarProps {
    simpleView?: boolean; // Optional prop for dashboard overview
}


export default function TourCalendar({ simpleView = false }: TourCalendarProps) {
  const [value, onChange] = useState<Value>(new Date());

  const bookingsByDate = useMemo(() => {
    const map = new Map<string, TourBooking[]>();
    toursMockData.forEach(booking => {
      const dateString = booking.date.toDateString();
      if (!map.has(dateString)) {
        map.set(dateString, []);
      }
      map.get(dateString)?.push(booking);
    });
    return map;
  }, []);

  const getAgentName = (agentId: string) => {
    return agentsMockData.find(a => a.id === agentId)?.name || 'Unknown Agent';
  };

  const tileContent = ({ date, view }: { date: Date; view: string }) => {
     if (view === 'month') {
      const dateString = date.toDateString();
      if (bookingsByDate.has(dateString)) {
         // Simple view: Just show a dot or small indicator
         if (simpleView) {
            return <div className="h-1 w-1 bg-primary rounded-full mx-auto mt-1"></div>;
          }
        // Full view: Show count or small badges
        const count = bookingsByDate.get(dateString)?.length || 0;
        return <Badge variant="secondary" className="text-xs absolute bottom-1 right-1">{count}</Badge>;
      }
    }
    return null;
  };

   // Filter bookings for the selected date (if a single date is selected)
   const selectedDate = Array.isArray(value) ? null : value;
   const todaysBookings = selectedDate ? bookingsByDate.get(selectedDate.toDateString()) || [] : [];

   // Filter for today/upcoming if simpleView is true
   const upcomingBookings = useMemo(() => {
       if (!simpleView) return [];
       const today = new Date();
       today.setHours(0,0,0,0); // Start of today
       return toursMockData
           .filter(b => b.date >= today)
           .sort((a, b) => a.date.getTime() - b.date.getTime()) // Sort by date
           .slice(0, 5); // Limit to first 5 upcoming
   }, [simpleView]);

  return (
    <div className={`flex ${simpleView ? 'flex-col' : 'flex-col md:flex-row'} gap-4 h-full`}>
       {!simpleView && (
           <div className="mx-auto md:mx-0">
            <Calendar
                onChange={onChange}
                value={value}
                tileContent={tileContent}
                className="rounded-md border shadow-sm !border-border bg-card text-card-foreground" // Apply Tailwind classes using !important if needed
                // Customizing react-calendar with Tailwind might require more specific selectors or overriding its CSS
            />
           </div>
       )}

      <div className={`flex-1 ${simpleView ? '' : 'bg-muted/30'} rounded-md p-4 overflow-y-auto`}>
        <h3 className="font-semibold mb-3">{simpleView ? "Upcoming Tours" : `Bookings for ${selectedDate ? format(selectedDate, 'PPP') : 'Selected Date'}`}</h3>
        {(simpleView ? upcomingBookings : todaysBookings).length > 0 ? (
          <ul className="space-y-3">
            {(simpleView ? upcomingBookings : todaysBookings).map(booking => (
              <li key={booking.id} className="text-xs border-l-4 border-primary pl-3 py-1">
                <p className="font-medium">{format(booking.date, 'p')} - {booking.clientName}</p>
                <p className="text-muted-foreground">Plot: {booking.plotId} | Agent: {getAgentName(booking.agentId)}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground mt-4 text-center">
              {simpleView ? "No upcoming tours scheduled." : "No bookings for this date."}
          </p>
        )}
      </div>
    </div>
  );
}
