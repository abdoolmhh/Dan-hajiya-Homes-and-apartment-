
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlusCircle, faEdit, faEye, faFilter, faSearchLocation, faUserTie, faCalendarAlt, faFilePdf } from '@fortawesome/free-solid-svg-icons';
import { siteInspectionsMockData, SiteInspection, employeesMockData, projectsMockData, SiteInspectionStatus } from '@/lib/mock-data';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';


const getStatusBadgeVariant = (status: SiteInspectionStatus) => {
    switch (status) {
      case 'Completed': return 'default'; // Green
      case 'Scheduled': return 'secondary'; 
      case 'Pending Report': return 'outline'; // Could be yellow/orange if theme supports
      case 'Cancelled': return 'destructive';
      default: return 'outline';
    }
};

export default function AdminSiteInspectionsPage() {
  const [inspections, setInspections] = useState<SiteInspection[]>(siteInspectionsMockData);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  // Add form state for new inspection
  const [newInspectionProjectId, setNewInspectionProjectId] = useState('');
  const [newInspectionStaffId, setNewInspectionStaffId] = useState('');
  const [newInspectionDate, setNewInspectionDate] = useState('');


  const handleAddInspection = (e: React.FormEvent) => {
    e.preventDefault();
    if(!newInspectionProjectId || !newInspectionStaffId || !newInspectionDate) {
        alert("Please fill all required fields.");
        return;
    }
    const project = projectsMockData.find(p => p.id === newInspectionProjectId);
    const staff = employeesMockData.find(s => s.id === newInspectionStaffId);

    if (!project || !staff) {
        alert("Invalid project or staff selected.");
        return;
    }

    const newInspection: SiteInspection = {
        id: `insp_${Date.now()}`,
        projectId: newInspectionProjectId,
        projectName: project.name,
        assignedStaffId: newInspectionStaffId,
        assignedStaffName: staff.name,
        inspectionDate: newInspectionDate,
        status: 'Scheduled',
    };
    setInspections(prev => [newInspection, ...prev]);
    setIsAddModalOpen(false);
    // Reset form fields
    setNewInspectionProjectId('');
    setNewInspectionStaffId('');
    setNewInspectionDate('');
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div>
            <CardTitle>Site Inspection Management</CardTitle>
            <CardDescription>Schedule, assign, and track site inspections for various projects.</CardDescription>
          </div>
          <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
            <DialogTrigger asChild>
                <Button><FontAwesomeIcon icon={faPlusCircle} className="mr-2"/> Schedule New Inspection</Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Schedule New Site Inspection</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleAddInspection} className="space-y-4 py-4">
                    <div>
                        <Label htmlFor="project-select">Project</Label>
                        <Select value={newInspectionProjectId} onValueChange={setNewInspectionProjectId} required>
                            <SelectTrigger id="project-select"><SelectValue placeholder="Select Project" /></SelectTrigger>
                            <SelectContent>
                                {projectsMockData.map(p => <SelectItem key={p.id} value={p.id}>{p.name} ({p.location})</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                     <div>
                        <Label htmlFor="staff-select">Assign To</Label>
                        <Select value={newInspectionStaffId} onValueChange={setNewInspectionStaffId} required>
                            <SelectTrigger id="staff-select"><SelectValue placeholder="Select Staff" /></SelectTrigger>
                            <SelectContent>
                                {employeesMockData.filter(e => e.status === 'Active').map(e => <SelectItem key={e.id} value={e.id}>{e.name} ({e.role})</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                    <div>
                        <Label htmlFor="inspection-date">Inspection Date</Label>
                        <Input id="inspection-date" type="date" value={newInspectionDate} onChange={e => setNewInspectionDate(e.target.value)} required />
                    </div>
                    <DialogFooter>
                        <DialogClose asChild><Button type="button" variant="outline">Cancel</Button></DialogClose>
                        <Button type="submit">Schedule Inspection</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          {/* Add Filters here: by Project, by Staff, by Date Range, by Status */}
          {inspections.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Project</TableHead>
                  <TableHead>Assigned Staff</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Report</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {inspections.map((inspection) => (
                  <TableRow key={inspection.id}>
                    <TableCell>
                        <div className="font-medium">{inspection.projectName}</div>
                        <div className="text-xs text-muted-foreground">{inspection.projectId}</div>
                    </TableCell>
                    <TableCell>
                        <FontAwesomeIcon icon={faUserTie} className="mr-1.5 h-3 w-3 text-muted-foreground"/>
                        {inspection.assignedStaffName}
                    </TableCell>
                    <TableCell>
                        <FontAwesomeIcon icon={faCalendarAlt} className="mr-1.5 h-3 w-3 text-muted-foreground"/>
                        {inspection.inspectionDate}
                    </TableCell>
                    <TableCell>
                      <Badge variant={getStatusBadgeVariant(inspection.status)}>{inspection.status}</Badge>
                    </TableCell>
                    <TableCell>
                        {inspection.reportLink ? (
                            <a href={inspection.reportLink} target="_blank" rel="noopener noreferrer">
                                <Button variant="link" size="sm" className="p-0 h-auto">
                                    <FontAwesomeIcon icon={faFilePdf} className="mr-1"/> View Report
                                </Button>
                            </a>
                        ) : (
                            <span className="text-xs text-muted-foreground">N/A</span>
                        )}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon" className="h-8 w-8 mr-1" title="View Details">
                        <FontAwesomeIcon icon={faEye} className="h-4 w-4"/>
                      </Button>
                       <Button variant="ghost" size="icon" className="h-8 w-8" title="Edit Inspection">
                        <FontAwesomeIcon icon={faEdit} className="h-4 w-4"/>
                      </Button>
                       {/* Add option to upload report or mark as complete */}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="text-center text-muted-foreground py-6">No site inspections scheduled or recorded.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
