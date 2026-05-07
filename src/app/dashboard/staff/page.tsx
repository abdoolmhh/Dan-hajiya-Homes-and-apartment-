

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import QuickStatsBar from "@/components/dashboard/staff/QuickStatsBar";
import TaskAppointmentTracker from "@/components/dashboard/staff/TaskAppointmentTracker";
import ClientManagementPreview from "@/components/dashboard/staff/ClientManagementPreview";
import TourBookingToolsPreview from "@/components/dashboard/staff/TourBookingToolsPreview";
import PerformanceTrackerPreview from "@/components/dashboard/staff/PerformanceTrackerPreview";
import DepartmentShortcuts from "@/components/dashboard/staff/DepartmentShortcuts";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";


export default function StaffDashboardPage() {
    // Mock staff data - replace with actual data fetching
    const staffName = "Amina Agent";
    const userRole = "Agent"; // Could be 'Staff', 'IT', 'Legal', 'Marketing' etc.

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <Card>
        <CardHeader>
          <CardTitle>Welcome back, {staffName}!</CardTitle>
          <CardDescription>Your daily overview and tools.</CardDescription>
        </CardHeader>
      </Card>

      {/* Quick Stats */}
      <QuickStatsBar />

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (Tasks & Appointments) */}
        <div className="lg:col-span-2 space-y-6">
            <TaskAppointmentTracker />
            <ClientManagementPreview />
        </div>

        {/* Right Column (Tools & Performance) */}
        <div className="space-y-6">
           <PerformanceTrackerPreview />
           <TourBookingToolsPreview />
           <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Documents</CardTitle>
                    <CardDescription>Quick access to templates and uploads.</CardDescription>
                </CardHeader>
                <CardContent>
                    {/* Placeholder content or simple links */}
                    <p className="text-sm text-muted-foreground mb-4">Access common documents or upload signed files.</p>
                    <Link href="/dashboard/staff/documents">
                       <Button variant="outline" className="w-full">Go to Documents <FontAwesomeIcon icon={faArrowRight} className="ml-2 h-4 w-4" /></Button>
                    </Link>
                </CardContent>
           </Card>
            {/* Conditionally render department shortcuts based on role */}
            {['IT', 'Legal', 'Marketing'].includes(userRole) && (
                <DepartmentShortcuts role={userRole} />
            )}
        </div>
      </div>
    </div>
  );
}
