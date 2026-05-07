import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilter, faPlus, faEye } from "@fortawesome/free-solid-svg-icons";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"; // For filtering

// Mock Data - Replace with actual fetching
type TicketStatus = 'Open' | 'In Progress' | 'Resolved' | 'Closed';
const mockTickets = [
  { id: 'TKT-001', subject: 'Cannot login to client portal', reportedBy: 'Charlie Client', assignedTo: 'IT Support', status: 'Open' as TicketStatus, priority: 'High', created: '2024-07-28' },
  { id: 'TKT-002', subject: 'Website loading slow', reportedBy: 'Internal', assignedTo: 'Web Team', status: 'In Progress' as TicketStatus, priority: 'Medium', created: '2024-07-27' },
  { id: 'TKT-003', subject: 'Request new email account', reportedBy: 'Alice Agent', assignedTo: 'IT Admin', status: 'Resolved' as TicketStatus, priority: 'Low', created: '2024-07-26' },
  { id: 'TKT-004', subject: 'Printer not working (Office A)', reportedBy: 'Bob Builder', assignedTo: 'IT Support', status: 'Closed' as TicketStatus, priority: 'Medium', created: '2024-07-25' },
];

const ticketStatuses: TicketStatus[] = ['Open', 'In Progress', 'Resolved', 'Closed'];


export default function SupportTicketsPage() {

   const getStatusBadgeVariant = (status: TicketStatus) => {
    switch (status) {
      case 'Open': return 'destructive';
      case 'In Progress': return 'secondary'; // Or a specific 'warning' variant if defined
      case 'Resolved': return 'default'; // Or 'success'
      case 'Closed': return 'outline';
      default: return 'outline';
    }
  };

   const getPriorityBadgeVariant = (priority: string) => {
     switch (priority) {
        case 'High': return 'destructive';
        case 'Medium': return 'secondary'; // Or yellow/orange
        case 'Low': return 'outline';
        default: return 'outline';
     }
   };


  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>IT Support Tickets</CardTitle>
            <CardDescription>Track and manage all reported IT issues.</CardDescription>
          </div>
           <Button><FontAwesomeIcon icon={faPlus} className="mr-2 h-4 w-4"/> New Ticket (Mock)</Button>
        </CardHeader>
        <CardContent>
           <Tabs defaultValue="all">
              <div className="mb-4 flex flex-col sm:flex-row items-center gap-4">
                <TabsList>
                  <TabsTrigger value="all">All</TabsTrigger>
                   {ticketStatuses.map(status => (
                     <TabsTrigger key={status} value={status.toLowerCase().replace(' ', '-')}>{status}</TabsTrigger>
                  ))}
                </TabsList>
                 <Button variant="outline" size="sm" className="ml-auto"><FontAwesomeIcon icon={faFilter} className="mr-2 h-4 w-4"/> Filters</Button>
              </div>

             {/* Wrap table in TabsContent or filter data based on selected tab */}
             <TabsContent value="all">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Ticket ID</TableHead>
                      <TableHead>Subject</TableHead>
                      <TableHead>Reported By</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockTickets.map((ticket) => (
                      <TableRow key={ticket.id}>
                        <TableCell className="font-mono text-xs">{ticket.id}</TableCell>
                        <TableCell className="font-medium">{ticket.subject}</TableCell>
                        <TableCell>{ticket.reportedBy}</TableCell>
                        <TableCell>
                          <Badge variant={getStatusBadgeVariant(ticket.status)}>{ticket.status}</Badge>
                        </TableCell>
                         <TableCell>
                          <Badge variant={getPriorityBadgeVariant(ticket.priority)}>{ticket.priority}</Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          {/* Add View/Edit Modal Trigger */}
                          <Button variant="ghost" size="icon">
                            <FontAwesomeIcon icon={faEye} className="h-4 w-4" />
                            <span className="sr-only">View Details</span>
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
             </TabsContent>
             {/* Add TabsContent for each status if needed */}
                {ticketStatuses.map(status => (
                 <TabsContent key={status} value={status.toLowerCase().replace(' ', '-')}>
                    {/* Filtered Table Placeholder - Implement filtering logic */}
                     <p className="text-center text-muted-foreground py-4">Table filtered for '{status}' tickets.</p>
                     {/* <Table> ... filtered data ... </Table> */}
                 </TabsContent>
                ))}
           </Tabs>
           {/* Add Pagination */}
        </CardContent>
      </Card>
    </div>
  );
}
