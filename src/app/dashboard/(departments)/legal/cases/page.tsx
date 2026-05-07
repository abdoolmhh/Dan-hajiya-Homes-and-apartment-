import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilter, faPlus, faFolderOpen, faUserTie } from "@fortawesome/free-solid-svg-icons";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

// Mock Data - Replace with actual fetching
type CaseStatus = 'Open' | 'Pending Review' | 'In Progress' | 'Resolved' | 'Closed';
const mockCases = [
  { id: 'CASE-2024-01', title: 'Boundary Dispute - Plot A-12 vs A-13', client: 'Charlie Client', assignedLawyer: 'Laura Legal', status: 'Open' as CaseStatus, openedDate: '2024-07-20' },
  { id: 'CASE-2024-02', title: 'Contract Review - Major Development', client: 'Internal', assignedLawyer: 'Michael Solicitor', status: 'Pending Review' as CaseStatus, openedDate: '2024-07-15' },
  { id: 'CASE-2024-03', title: 'Lease Agreement Negotiation - Zone C', client: 'Commercial Inc.', assignedLawyer: 'Laura Legal', status: 'In Progress' as CaseStatus, openedDate: '2024-06-25' },
  { id: 'CASE-2024-04', title: 'Title Deed Correction - Plot B-5', client: 'Diana Dweller', assignedLawyer: 'Michael Solicitor', status: 'Resolved' as CaseStatus, openedDate: '2024-06-10' },
];

const caseStatuses: CaseStatus[] = ['Open', 'Pending Review', 'In Progress', 'Resolved', 'Closed'];

export default function CaseTrackerPage() {

   const getStatusBadgeVariant = (status: CaseStatus) => {
    switch (status) {
      case 'Open': return 'destructive';
      case 'Pending Review': return 'secondary'; // Or yellow/orange
      case 'In Progress': return 'default'; // Or blue/purple
      case 'Resolved': return 'outline'; // Or green
      case 'Closed': return 'outline';
      default: return 'outline';
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Legal Case Tracker</CardTitle>
            <CardDescription>Monitor and manage ongoing legal matters.</CardDescription>
          </div>
           {/* Add Dialog Trigger for New Case */}
           <Button><FontAwesomeIcon icon={faPlus} className="mr-2 h-4 w-4"/> New Case (Mock)</Button>
        </CardHeader>
        <CardContent>
            <Tabs defaultValue="active">
              <div className="mb-4 flex flex-col sm:flex-row items-center gap-4">
                 {/* Simplified Tabs for Active/All/Closed */}
                 <TabsList>
                   <TabsTrigger value="active">Active</TabsTrigger> {/* Combines Open, Pending, In Progress */}
                   <TabsTrigger value="all">All Cases</TabsTrigger>
                   <TabsTrigger value="closed">Closed/Resolved</TabsTrigger>
                 </TabsList>
                  {/* Advanced Filter Button */}
                 <Button variant="outline" size="sm" className="ml-auto"><FontAwesomeIcon icon={faFilter} className="mr-2 h-4 w-4"/> Filters</Button>
              </div>

              {/* Active Cases Tab */}
                <TabsContent value="active">
                   {/* Filter mockCases for active statuses */}
                    <CaseTable cases={mockCases.filter(c => c.status === 'Open' || c.status === 'Pending Review' || c.status === 'In Progress')} getStatusBadgeVariant={getStatusBadgeVariant}/>
                </TabsContent>

                 {/* All Cases Tab */}
                 <TabsContent value="all">
                    <CaseTable cases={mockCases} getStatusBadgeVariant={getStatusBadgeVariant} />
                 </TabsContent>

                  {/* Closed/Resolved Cases Tab */}
                 <TabsContent value="closed">
                    {/* Filter mockCases for closed/resolved statuses */}
                     <CaseTable cases={mockCases.filter(c => c.status === 'Resolved' || c.status === 'Closed')} getStatusBadgeVariant={getStatusBadgeVariant}/>
                 </TabsContent>

            </Tabs>
            {/* Add Pagination */}
        </CardContent>
      </Card>
    </div>
  );
}


// Reusable Table Component for Cases
interface CaseTableProps {
    cases: typeof mockCases;
    getStatusBadgeVariant: (status: CaseStatus) => "default" | "secondary" | "destructive" | "outline";
}

function CaseTable({ cases, getStatusBadgeVariant }: CaseTableProps) {
    if (cases.length === 0) {
        return <p className="text-center text-muted-foreground py-4">No cases match the current filter.</p>;
    }
    return (
        <Table>
            <TableHeader>
            <TableRow>
                <TableHead>Case ID</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Client/Subject</TableHead>
                <TableHead>Assigned</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
            </TableRow>
            </TableHeader>
            <TableBody>
            {cases.map((legalCase) => (
                <TableRow key={legalCase.id}>
                <TableCell className="font-mono text-xs">{legalCase.id}</TableCell>
                <TableCell className="font-medium max-w-xs truncate">{legalCase.title}</TableCell>
                <TableCell>{legalCase.client}</TableCell>
                <TableCell>
                    <FontAwesomeIcon icon={faUserTie} className="mr-1 h-3 w-3 text-muted-foreground"/>
                    {legalCase.assignedLawyer}
                </TableCell>
                <TableCell>
                    <Badge variant={getStatusBadgeVariant(legalCase.status)}>{legalCase.status}</Badge>
                </TableCell>
                <TableCell className="text-right">
                    {/* Add View/Manage Dialog Trigger */}
                    <Button variant="ghost" size="icon">
                        <FontAwesomeIcon icon={faFolderOpen} className="h-4 w-4" />
                        <span className="sr-only">Open Case</span>
                    </Button>
                </TableCell>
                </TableRow>
            ))}
            </TableBody>
        </Table>
    );
}
