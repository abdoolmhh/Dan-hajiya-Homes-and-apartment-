
'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar } from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { toursMockData, TourBooking } from '@/lib/mock-data';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCalendarAlt, faExternalLinkAlt } from '@fortawesome/free-solid-svg-icons';
import Link from 'next/link';
import { format, isSameDay } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { ScrollArea } from '@/components/ui/scroll-area';

type ValuePiece = Date | null;
type Value = ValuePiece | [ValuePiece, ValuePiece];

const getStatusColor = (status?: TourBooking['status']): string => {
  switch (status) {
    case 'Confirmed': return 'hsl(var(--chart-1))'; // Primary blue
    case 'Pending': return 'hsl(var(--chart-4))'; // Lighter blue
    case 'VIP': return 'hsl(var(--chart-2))';      // Accent blue/gold (if gold is desired, update HSL)
    case 'Cancelled': return 'hsl(var(--destructive))'; // Red
    default: return 'hsl(var(--muted-foreground))';
  }
};

export default function TourCalendarSnapshot() {
  const [currentDate, setCurrentDate] = useState<Value>(new Date());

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

  const tileContent = ({ date, view }: { date: Date; view: string }) => {
    if (view === 'month') {
      const dateString = date.toDateString();
      const bookingsOnDate = bookingsByDate.get(dateString);
      if (bookingsOnDate && bookingsOnDate.length > 0) {
        return (
          <div className="absolute bottom-0.5 left-1/2 -translate-x-1/2 flex space-x-0.5">
            {bookingsOnDate.slice(0, 3).map((booking, index) => ( // Show max 3 dots
              <div key={index} className="h-1 w-1 rounded-full" style={{ backgroundColor: getStatusColor(booking.status) }}></div>
            ))}
          </div>
        );
      }
    }
    return null;
  };

  const selectedDateForDisplay = Array.isArray(currentDate) ? currentDate[0] : currentDate;
  const toursForSelectedDate = selectedDateForDisplay ? bookingsByDate.get(selectedDateForDisplay.toDateString()) || [] : [];

  return (
    <Card className="shadow-lg h-full flex flex-col">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold flex items-center">
          <FontAwesomeIcon icon={faCalendarAlt} className="mr-2 text-primary" />
          Tour Calendar Snapshot
        </CardTitle>
        <CardDescription className="text-xs">Quick view of booked tours.</CardDescription>
      </CardHeader>
      <CardContent className="p-2 sm:p-3 flex-grow flex flex-col md:flex-row gap-3 md:gap-4 items-start">
        <div className="w-full md:w-auto mx-auto">
          <Calendar
            onChange={setCurrentDate}
            value={currentDate}
            tileContent={tileContent}
            className="react-calendar !border-0 !shadow-none !w-full !text-xs sm:!text-sm"
            tileClassName={({ date, view }) => view === 'month' && selectedDateForDisplay && isSameDay(date, selectedDateForDisplay) ? '!bg-accent !text-accent-foreground font-semibold' : null}
          />
        </div>
        <div className="w-full md:flex-1 mt-2 md:mt-0 pr-1">
          <h4 className="text-xs sm:text-sm font-medium mb-1.5 text-foreground">
            {selectedDateForDisplay ? `Tours for ${format(selectedDateForDisplay, 'MMM dd, yyyy')}` : 'Select a date'}
          </h4>
          <ScrollArea className="h-[120px] sm:h-[150px]">
            {toursForSelectedDate.length > 0 ? (
              <ul className="space-y-1.5">
                {toursForSelectedDate.map(tour => (
                  <TooltipProvider key={tour.id} delayDuration={50}>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <li className="text-xs p-1.5 rounded-md bg-muted/30 dark:bg-muted/10 border-l-2" style={{ borderColor: getStatusColor(tour.status) }}>
                          <p className="font-medium truncate text-foreground/90">{tour.clientName}</p>
                          <p className="text-muted-foreground truncate text-[11px] sm:text-xs">{format(tour.date, 'p')} - {tour.estateName || tour.plotId}</p>
                        </li>
                      </TooltipTrigger>
                      <TooltipContent className="text-xs p-2">
                        <p>Client: {tour.clientName}</p>
                        <p>Estate: {tour.estateName || 'N/A'}</p>
                        <p>Plot: {tour.plotId}</p>
                        <p>Time: {format(tour.date, 'p')}</p>
                        <p>Agent: {tour.agentId.replace('agent_', 'Agent ')}</p>
                        {tour.status && <p>Status: <Badge variant="outline" className="capitalize text-[10px] px-1 py-0" style={{backgroundColor: getStatusColor(tour.status), color: 'white'}}>{tour.status}</Badge></p>}
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-muted-foreground italic text-center pt-4">No tours scheduled.</p>
            )}
          </ScrollArea>
        </div>
      </CardContent>
      <div className="p-3 border-t mt-auto">
        <Link href="/dashboard/ceo/bookings" passHref>
          <Button variant="outline" size="sm" className="w-full text-xs">
            <FontAwesomeIcon icon={faExternalLinkAlt} className="mr-1.5 h-3 w-3" /> View Full Calendar
          </Button>
        </Link>
      </div>
    </Card>
  );
}
