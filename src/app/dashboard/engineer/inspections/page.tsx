
'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearchLocation, faEye, faFileUpload, faFilePdf, faFilter, faCalendarDays, faHardHat } from '@fortawesome/free-solid-svg-icons';
import { siteInspectionsMockData, SiteInspection, SiteInspectionStatus } from '@/lib/mock-data';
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
import { Textarea } from '@/components/ui/textarea';

// Mock current engineer ID
const MOCK_ENGINEER_ID = 'eng_samuel_a';

const getStatusBadgeVariant = (status: SiteInspectionStatus) => {
    switch (status) {
      case 'Completed': return 'default';
      case 'Scheduled': return 'secondary';
      case 'Pending Report': return 'outline'; // Consider warning variant
      case 'Cancelled': return 'destructive';
      default: return 'outline';
    }
};

export default function EngineerInspectionsPage() {
  const engineerInspections = useMemo(() => {
    return siteInspectionsMockData.filter(insp => insp.assignedStaffId === MOCK_ENGINEER_ID)
      .sort((a,b) => new Date(b.inspectionDate).getTime() - new Date(a.inspectionDate).getTime());
  }, []);

  const [selectedInspection, setSelectedInspection] = useState<SiteInspection | null>(null);
  const [isViewReportModalOpen, setIsViewReportModalOpen] = useState(false);
  const [isUploadReportModalOpen, setIsUploadReportModalOpen] = useState(false);
  const [reportNotes, setReportNotes] = useState('');
  const [reportFile, setReportFile] = useState<File | null>(null);

  const openViewReportModal = (inspection: SiteInspection) => {
    setSelectedInspection(inspection);
    setIsViewReportModalOpen(true);
  };

  const openUploadReportModal = (inspection: SiteInspection) => {
    setSelectedInspection(inspection);
    setReportNotes(inspection.reportNotes || '');
    setReportFile(null);
    setIsUploadReportModalOpen(true);
  };
  
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setReportFile(event.target.files[0]);
    }
  };

  const handleUploadReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedInspection) {
      // Mock upload
      console.log(`Uploading report for inspection ${selectedInspection.id}. Notes: ${reportNotes}. File: ${reportFile?.name || 'No file'}`);
      // Update local state or call API in real app
      alert(`Mock: Report for ${selectedInspection.projectName} uploaded. Notes: ${reportNotes || 'N/A'}. File: ${reportFile?.name || 'N/A'}`);
      setIsUploadReportModalOpen(false);
    }
  };


  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div>
            <CardTitle className="flex items-center gap-2"><FontAwesomeIcon icon={faSearchLocation}/> My Site Inspections</CardTitle>
            <CardDescription>View your scheduled inspections and submit reports.</CardDescription>
          </div>
          {/* Add filter/sort options if needed */}
        </CardHeader>
        <CardContent>
          {engineerInspections.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Project</TableHead>
                  <TableHead>Inspection Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Report</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {engineerInspections.map((inspection) => (
                  <TableRow key={inspection.id}>
                    <TableCell>
                        <div className="font-medium">{inspection.projectName}</div>
                        <div className="text-xs text-muted-foreground">{inspection.projectId}</div>
                    </TableCell>
                    <TableCell>
                        <FontAwesomeIcon icon={faCalendarDays} className="mr-1.5 h-3 w-3 text-muted-foreground"/>
                        {inspection.inspectionDate}
                    </TableCell>
                    <TableCell>
                      <Badge variant={getStatusBadgeVariant(inspection.status)}>{inspection.status}</Badge>
                    </TableCell>
                    <TableCell>
                        {inspection.reportLink ? (
                            <Button variant="link" size="sm" className="p-0 h-auto text-xs" onClick={() => openViewReportModal(inspection)}>
                                <FontAwesomeIcon icon={faFilePdf} className="mr-1"/> View Report
                            </Button>
                        ) : inspection.status === 'Pending Report' || inspection.status === 'Scheduled' ? (
                            <span className="text-xs text-muted-foreground italic">Awaiting Report</span>
                        ) : (
                             <span className="text-xs text-muted-foreground">N/A</span>
                        )}
                    </TableCell>
                    <TableCell className="text-right">
                       {inspection.status === 'Pending Report' || inspection.status === 'Scheduled' && (
                        <Button variant="outline" size="sm" className="text-xs" onClick={() => openUploadReportModal(inspection)}>
                            <FontAwesomeIcon icon={faFileUpload} className="mr-2 h-3 w-3"/> Submit Report
                        </Button>
                       )}
                        <Button variant="ghost" size="icon" className="h-8 w-8 ml-1" title="View Details" onClick={() => openViewReportModal(inspection)}>
                            <FontAwesomeIcon icon={faEye} className="h-4 w-4"/>
                        </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="text-center text-muted-foreground py-6">No site inspections assigned to you.</p>
          )}
        </CardContent>
      </Card>

      {/* View Report Modal */}
      {selectedInspection && (
        <Dialog open={isViewReportModalOpen} onOpenChange={setIsViewReportModalOpen}>
            <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle>Inspection Report: {selectedInspection.projectName}</DialogTitle>
                    <DialogDescription>Date: {selectedInspection.inspectionDate} | Status: {selectedInspection.status}</DialogDescription>
                </DialogHeader>
                <div className="py-4 max-h-[60vh] overflow-y-auto pr-2">
                    {selectedInspection.reportNotes && (
                        <div className="mb-4">
                            <h4 className="font-semibold text-sm">Notes:</h4>
                            <p className="text-sm text-muted-foreground whitespace-pre-wrap">{selectedInspection.reportNotes}</p>
                        </div>
                    )}
                    {selectedInspection.reportLink ? (
                        <a href={selectedInspection.reportLink} target="_blank" rel="noopener noreferrer" className="block">
                            <Button variant="outline"><FontAwesomeIcon icon={faFilePdf} className="mr-2"/> Download Full Report (PDF)</Button>
                        </a>
                    ) : (
                        <p className="text-sm text-muted-foreground italic">No report file available for this inspection.</p>
                    )}
                </div>
                <DialogFooter><DialogClose asChild><Button variant="outline">Close</Button></DialogClose></DialogFooter>
            </DialogContent>
        </Dialog>
      )}

      {/* Upload Report Modal */}
      {selectedInspection && (
        <Dialog open={isUploadReportModalOpen} onOpenChange={setIsUploadReportModalOpen}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Submit Report for: {selectedInspection.projectName}</DialogTitle>
                    <DialogDescription>Inspection Date: {selectedInspection.inspectionDate}</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleUploadReport} className="space-y-4 py-4">
                    <div>
                        <Label htmlFor="report-notes">Notes / Observations</Label>
                        <Textarea id="report-notes" value={reportNotes} onChange={e => setReportNotes(e.target.value)} placeholder="Enter your inspection findings and notes..." rows={5}/>
                    </div>
                    <div>
                        <Label htmlFor="report-file">Upload Report File (PDF, DOCX, JPG)</Label>
                        <Input id="report-file" type="file" onChange={handleFileUpload} accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"/>
                         {reportFile && <p className="text-xs text-muted-foreground mt-1">Selected: {reportFile.name}</p>}
                    </div>
                    <DialogFooter>
                        <DialogClose asChild><Button type="button" variant="outline">Cancel</Button></DialogClose>
                        <Button type="submit">Upload Report</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
