import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import TourCalendar from "@/components/dashboard/ceo/TourCalendar";
// Remove unused imports like Select, Button, Filter icon if they are handled within TourCalendar

export default function CeoBookingsPage() {
  // Filtering logic might now be handled within TourCalendar or passed as props

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Tour Bookings Calendar</CardTitle>
          <CardDescription>View and manage upcoming appointments.</CardDescription>
        </CardHeader>
        <CardContent className="min-h-[600px]"> {/* Ensure sufficient height */}
           {/* Render the full TourCalendar component */}
           <TourCalendar />
           {/* Agent/Date filtering might be integrated into TourCalendar or added here */}
           {/* Example:
           <div className="flex gap-4 mb-4">
               <Select> ... Agent Filter ... </Select>
               <Button> Date Range </Button>
           </div>
           */}
        </CardContent>
      </Card>
    </div>
  );
}
