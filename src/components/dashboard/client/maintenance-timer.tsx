
'use client';

import React, { useState, useEffect } from 'react';
import { Progress } from "@/components/ui/progress";
import { differenceInDays, differenceInHours, differenceInMinutes, formatDistanceStrict } from 'date-fns';

interface MaintenanceTimerProps {
  expiryTimestamp: number;
}

export default function MaintenanceTimer({ expiryTimestamp }: MaintenanceTimerProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    totalDays: 0,
    progress: 0,
    expired: false,
  });

  const totalMaintenancePeriodDays = 730; // 2 years

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = Date.now();
      const difference = expiryTimestamp - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, totalDays: 0, progress: 100, expired: true });
        return;
      }

      const totalDaysLeft = differenceInDays(expiryTimestamp, now);
      const days = totalDaysLeft;
      const hours = differenceInHours(expiryTimestamp, now) % 24;
      const minutesVal = differenceInMinutes(expiryTimestamp, now) % 60;
      
      const progress = Math.max(0, Math.min(100, ((totalMaintenancePeriodDays - totalDaysLeft) / totalMaintenancePeriodDays) * 100));

      setTimeLeft({ days, hours, minutes: minutesVal, totalDays: totalDaysLeft, progress, expired: false });
    };

    calculateTimeLeft();
    const timerInterval = setInterval(calculateTimeLeft, 1000 * 60); // Update every minute
    return () => clearInterval(timerInterval);
  }, [expiryTimestamp, totalMaintenancePeriodDays]);

  const formattedDistance = timeLeft.expired
    ? "Maintenance Period Expired"
    : formatDistanceStrict(expiryTimestamp, Date.now(), { addSuffix: true });

  let progressColorClass = "bg-primary"; 
  if (timeLeft.totalDays <= 30) { 
    progressColorClass = "bg-destructive"; 
  } else if (timeLeft.totalDays <= 180) { 
    progressColorClass = "bg-yellow-500"; 
  }

  return (
    <div className="space-y-2">
      {timeLeft.expired ? (
         <p className="text-md font-semibold text-destructive">{formattedDistance}</p>
      ) : (
        <div>
          <p className="text-xs text-muted-foreground mb-1">Maintenance Active ({formattedDistance})</p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
              <div className="w-full sm:flex-1">
                 <Progress value={timeLeft.progress} className="h-3" indicatorClassName={progressColorClass}/>
              </div>
              <span className="text-xl font-semibold whitespace-nowrap">
                  {timeLeft.days}<span className="text-xs text-muted-foreground">d</span> {timeLeft.hours}<span className="text-xs text-muted-foreground">h</span> {timeLeft.minutes}<span className="text-xs text-muted-foreground">m</span>
             </span>
          </div>
            <p className="text-xs text-muted-foreground mt-1">{timeLeft.totalDays} total days remaining.</p>
        </div>
      )}
    </div>
  );
}
