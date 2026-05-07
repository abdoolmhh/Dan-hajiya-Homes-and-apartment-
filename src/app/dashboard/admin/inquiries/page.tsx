
'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilter, faEye, faEdit, faUserCheck, faEnvelopeOpenText, faSearch } from "@fortawesome/free-solid-svg-icons";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DatePickerWithRange } from "@/components/ui/date-range-picker";
import type { DateRange } from "react-day-picker";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { mockInquiriesData, LeadInquiry, employeesMockData } from '@/lib/mock-data';
import { format, parseISO, isWithinInterval, startOfDay, endOfDay } from 'date-fns';
import { useToast } from '@/hooks/use-toast';
import { Label } from '@/components/ui/label';

type InquiryStatus = LeadInquiry['status'];
const inquiryStatuses: InquiryStatus[] = ['New', 'Contacted', 'Qualified', 'Unqualified', 'Converted'];
const inquirySources: LeadInquiry['source'][] = ['Contact Form', 'Landing Page - Diaspora', 'Landing Page - Luxury', 'Landing Page - Zero Hassle', 'Landing Page - Custom Build', 'Direct Email', 'Phone Call'];

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<LeadInquiry[]>(mockInquiriesData);
  const [filterStatus, setFilterStatus] = useState<InquiryStatus | 'all'>('all');
  const [filterSource, setFilterSource] = useState<LeadInquiry['source'] | 'all'>('all');
  const [filterDateRange, setFilterDateRange] = useState<DateRange | undefined>(undefined);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedInquiry, setSelectedInquiry] = useState<LeadInquiry | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [assignToAgentId, setAssignToAgentId] = useState('');
  const { toast } = useToast();

  const filteredInquiries = useMemo(() => {
    return inquiries.filter(inquiry => {
      const matchesSearch =
        inquiry.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        inquiry.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (inquiry.phone && inquiry.phone.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (inquiry.propertyNameInquired && inquiry.propertyNameInquired.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesStatus = filterStatus === 'all' || inquiry.status === filterStatus;
      const matchesSource = filterSource === 'all' || inquiry.source === filterSource;
      let matchesDate = true;
      if (filterDateRange?.from && filterDateRange?.to) {
        matchesDate = isWithinInterval(inquiry.timestamp, { start: startOfDay(filterDateRange.from), end: endOfDay(filterDateRange.to) });
      } else if (filterDateRange?.from) {
        matchesDate = isWithinInterval(inquiry.timestamp, { start: startOfDay(filterDateRange.from), end: endOfDay(filterDateRange.from) });
      }
      return matchesSearch && matchesStatus && matchesSource && matchesDate;
    }).sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  }, [inquiries, searchTerm, filterStatus, filterSource, filterDateRange]);

  const openViewModal = (inquiry: LeadInquiry) => {
    setSelectedInquiry(inquiry);
    setIsViewModalOpen(true);
  };

  const openAssignModal = (inquiry: LeadInquiry) => {
    setSelectedInquiry(inquiry);
    setIsAssignModalOpen(true);
  };

  const handleMarkStatus = (inquiryId: string, newStatus: InquiryStatus) => {
    setInquiries(prev => prev.map(inq => inq.id === inquiryId ? { ...inq, status: newStatus } : inq));
    toast({ title: "Status Updated", description: `Inquiry ${inquiryId} marked as ${newStatus}.` });
  };
  
  const handleAssignToAgent = () => {
    if (!selectedInquiry || !assignToAgentId) return;
    const agent = employeesMockData.find(e => e.id === assignToAgentId);
    setInquiries(prev => prev.map(inq => inq.id === selectedInquiry.id ? { ...inq, assignedTo: assignToAgentId, status: 'Contacted' } : inq));
    toast({ title: "Inquiry Assigned", description: `Inquiry ${selectedInquiry.id} assigned to ${agent?.name || assignToAgentId}.` });
    setIsAssignModalOpen(false);
    setAssignToAgentId('');
    setSelectedInquiry(null);
  };

  const getStatusBadgeVariant = (status: InquiryStatus) => {
    switch (status) {
      case 'New': return 'default';
      case 'Contacted': return 'secondary';
      case 'Qualified': return 'outline'; 
      case 'Unqualified': return 'destructive';
      case 'Converted': return 'default'; 
      default: return 'outline';
    }
  };
  
  const availableAgents = employeesMockData.filter(emp => emp.role.toLowerCase().includes('agent') || emp.role.toLowerCase().includes('sales'));

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><FontAwesomeIcon icon={faEnvelopeOpenText} /> Customer Inquiries & Leads</CardTitle>
          <CardDescription>Manage all incoming customer inquiries and leads from various sources.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-6 p-4 border rounded-lg space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
              <div className="relative">
                <Label htmlFor="admin-inquiry-search">Search Inquiries</Label>
                <FontAwesomeIcon icon={faSearch} className="absolute left-2.5 top-[calc(50%+0.3rem)] -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="admin-inquiry-search" type="search" placeholder="Name, email, phone, property..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-8 w-full"/>
              </div>
              <div>
                <Label htmlFor="admin-inquiry-status-filter">Status</Label>
                <Select value={filterStatus} onValueChange={(val) => setFilterStatus(val as InquiryStatus | 'all')}>
                  <SelectTrigger id="admin-inquiry-status-filter"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    {inquiryStatuses.map(stat => <SelectItem key={stat} value={stat}>{stat}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="admin-inquiry-source-filter">Source</Label>
                <Select value={filterSource} onValueChange={(val) => setFilterSource(val as LeadInquiry['source'] | 'all')}>
                  <SelectTrigger id="admin-inquiry-source-filter"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Sources</SelectItem>
                    {inquirySources.map(src => <SelectItem key={src} value={src}>{src}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="admin-inquiry-date-filter">Date Range</Label>
                <DatePickerWithRange id="admin-inquiry-date-filter" date={filterDateRange} onDateChange={setFilterDateRange} className="w-full" />
              </div>
            </div>
          </div>

          {filteredInquiries.length > 0 ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Property/Subject</TableHead>
                    <TableHead>Source</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Assigned To</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredInquiries.map((inquiry) => (
                    <TableRow key={inquiry.id}>
                      <TableCell className="text-xs">{format(inquiry.timestamp, 'PP p')}</TableCell>
                      <TableCell>
                        <div className="font-medium">{inquiry.customerName}</div>
                        <div className="text-xs text-muted-foreground">{inquiry.email}</div>
                        <div className="text-xs text-muted-foreground">{inquiry.phone}</div>
                      </TableCell>
                      <TableCell className="text-xs">{inquiry.propertyNameInquired || 'General Inquiry'}</TableCell>
                      <TableCell className="text-xs"><Badge variant="outline">{inquiry.source}</Badge></TableCell>
                      <TableCell><Badge variant={getStatusBadgeVariant(inquiry.status)}>{inquiry.status}</Badge></TableCell>
                      <TableCell className="text-xs">{employeesMockData.find(e=>e.id === inquiry.assignedTo)?.name || 'Unassigned'}</TableCell>
                      <TableCell className="text-right space-x-1 whitespace-nowrap">
                        <Button variant="ghost" size="sm" className="text-xs" onClick={() => openViewModal(inquiry)}><FontAwesomeIcon icon={faEye} className="mr-1 h-3 w-3" /> View</Button>
                        <Button variant="ghost" size="sm" className="text-xs" onClick={() => openAssignModal(inquiry)}><FontAwesomeIcon icon={faUserCheck} className="mr-1 h-3 w-3" /> Assign</Button>
                        {/* Mock "Mark As" dropdown could be here */}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-10">No inquiries found matching your criteria.</p>
          )}
        </CardContent>
      </Card>

      {/* View Inquiry Details Modal */}
      {selectedInquiry && (
        <Dialog open={isViewModalOpen} onOpenChange={setIsViewModalOpen}>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Inquiry Details: {selectedInquiry.customerName}</DialogTitle>
              <DialogDescription>From: {selectedInquiry.source} on {format(selectedInquiry.timestamp, 'PPP p')}</DialogDescription>
            </DialogHeader>
            <div className="py-4 space-y-3 max-h-[60vh] overflow-y-auto pr-2">
              <div><strong>Customer:</strong> {selectedInquiry.customerName}</div>
              <div><strong>Email:</strong> {selectedInquiry.email}</div>
              <div><strong>Phone:</strong> {selectedInquiry.phone}</div>
              <div><strong>Inquired About:</strong> {selectedInquiry.propertyNameInquired || 'N/A'}</div>
              <div className="flex items-center gap-1"><strong>Status:</strong> <Badge variant={getStatusBadgeVariant(selectedInquiry.status)}>{selectedInquiry.status}</Badge></div>
              <div><strong>Assigned To:</strong> {employeesMockData.find(e=>e.id === selectedInquiry.assignedTo)?.name || 'Unassigned'}</div>
              {selectedInquiry.message && (
                <div>
                  <strong>Message:</strong>
                  <p className="text-sm text-muted-foreground whitespace-pre-wrap bg-muted/50 p-2 rounded-md">{selectedInquiry.message}</p>
                </div>
              )}
            </div>
            <DialogFooter>
              <DialogClose asChild><Button variant="outline">Close</Button></DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Assign Inquiry Modal */}
      {selectedInquiry && (
        <Dialog open={isAssignModalOpen} onOpenChange={setIsAssignModalOpen}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Assign Inquiry: {selectedInquiry.customerName}</DialogTitle>
              <DialogDescription>Assign this inquiry to an agent or staff member.</DialogDescription>
            </DialogHeader>
            <div className="py-4">
              <Label htmlFor="assign-agent-select">Select Agent/Staff</Label>
              <Select value={assignToAgentId} onValueChange={setAssignToAgentId}>
                <SelectTrigger id="assign-agent-select"><SelectValue placeholder="Choose an agent" /></SelectTrigger>
                <SelectContent>
                  {availableAgents.map(agent => (
                    <SelectItem key={agent.id} value={agent.id}>{agent.name} ({agent.role})</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <DialogFooter>
              <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
              <Button onClick={handleAssignToAgent} disabled={!assignToAgentId}>Confirm Assignment</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

