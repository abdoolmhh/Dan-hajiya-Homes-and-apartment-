
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUsers, faTasks, faCalendarCheck } from "@fortawesome/free-solid-svg-icons";

// Mock data - replace with actual fetching
const stats = {
    assignedClients: 12,
    pendingTasks: 3,
    upcomingAppointmentsToday: 2,
};

export default function QuickStatsBar() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Assigned Clients</CardTitle>
          <FontAwesomeIcon icon={faUsers} className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.assignedClients}</div>
          {/* <p className="text-xs text-muted-foreground">+2 from last week</p> */}
        </CardContent>
      </Card>
       <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Pending Tasks</CardTitle>
           <FontAwesomeIcon icon={faTasks} className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.pendingTasks}</div>
           {/* <p className="text-xs text-muted-foreground">Due this week</p> */}
        </CardContent>
      </Card>
       <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Appointments Today</CardTitle>
          <FontAwesomeIcon icon={faCalendarCheck} className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.upcomingAppointmentsToday}</div>
          {/* <p className="text-xs text-muted-foreground">View Calendar</p> */}
        </CardContent>
      </Card>
    </div>
  );
}
