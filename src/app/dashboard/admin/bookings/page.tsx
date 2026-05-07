import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFilter, faEye, faEdit, faTrashAlt } from '@fortawesome/free-solid-svg-icons'; // Use faTrashAlt
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Mock Booking Data
type BookingStatus = 'Pending' | 'Confirmed' | 'Cancelled';
const mockBookings = [
  { id: 'book_1', clientName: 'Charlie Client', property: 'Plot A-12', bookingDate: '2024-07-20', tourDate: '2024-08-05', agent: 'Alice Agent', status: 'Confirmed' as BookingStatus },
  { id: 'book_2', clientName: 'David Dweller', property: 'Villa B-3', bookingDate: '2024-07-25', tourDate: '2024-08-10', agent: 'Bob Builder', status: 'Pending' as BookingStatus },
  { id: 'book_3', clientName: 'Eve Enquirer', property: 'Condo C-7', bookingDate: '2024-07-18', tourDate: '2024-07-30', agent: 'Alice Agent', status: 'Cancelled' as BookingStatus },
];

const bookingStatuses: BookingStatus[] = ['Pending', 'Confirmed', 'Cancelled'];

export default function BookingsManagementPage() {
  // Add state and functions for filtering, viewing details, etc.

  const getStatusBadgeVariant = (status: BookingStatus) => {
    switch (status) {
      case 'Confirmed': return 'default'; // Green in the new theme
      case 'Pending': return 'secondary'; // Dark Gray in the new theme
      case 'Cancelled': return 'destructive';
      default: return 'outline';
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Orders & Bookings Management</CardTitle>
          <CardDescription>View and manage all client tour bookings.</CardDescription>
        </CardHeader>
        <CardContent>
           <div className="mb-4 flex flex-col sm:flex-row items-center gap-4">
             <Tabs defaultValue="all" className="w-full sm:w-auto">
               <TabsList>
                 <TabsTrigger value="all">All</TabsTrigger>
                 {bookingStatuses.map(status => (
                   <TabsTrigger key={status} value={status.toLowerCase()}>{status}</TabsTrigger>
                 ))}
               </TabsList>
             </Tabs>
             <div className="relative w-full sm:ml-auto sm:w-auto max-w-xs">
                <Input type="search" placeholder="Search bookings..." />
             </div>
             {/* <Button variant="outline" className="w-full sm:w-auto"><FontAwesomeIcon icon={faFilter} className="mr-2 h-4 w-4" /> Filters</Button> */}
          </div>

           {/* Add TabsContent wrapper if using Tabs for filtering */}
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Booking ID</TableHead>
                    <TableHead>Client</TableHead>
                    <TableHead>Property</TableHead>
                    <TableHead>Tour Date</TableHead>
                    <TableHead>Agent</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockBookings.map((booking) => (
                    <TableRow key={booking.id}>
                      <TableCell className="font-mono text-xs">{booking.id}</TableCell>
                      <TableCell>{booking.clientName}</TableCell>
                      <TableCell>{booking.property}</TableCell>
                      <TableCell>{booking.tourDate}</TableCell>
                      <TableCell>{booking.agent}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusBadgeVariant(booking.status)}>{booking.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                         <Button variant="ghost" size="icon" className="mr-2">
                           <FontAwesomeIcon icon={faEye} className="h-4 w-4" />
                           <span className="sr-only">View Details</span>
                        </Button>
                        <Button variant="ghost" size="icon" className="mr-2">
                           <FontAwesomeIcon icon={faEdit} className="h-4 w-4" />
                          <span className="sr-only">Edit Booking</span>
                        </Button>
                         {booking.status !== 'Cancelled' && (
                           <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive/80">
                              <FontAwesomeIcon icon={faTrashAlt} className="h-4 w-4" />
                             <span className="sr-only">Cancel Booking</span>
                           </Button>
                         )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
           {/* Add Pagination if needed */}
        </CardContent>
      </Card>
    </div>
  );
}
