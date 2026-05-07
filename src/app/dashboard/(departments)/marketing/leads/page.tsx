
'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faInbox, faFilter, faUserCheck, faEnvelopeOpenText, faSearch, faCalendarDays, faEye } from '@fortawesome/free-solid-svg-icons';
import { mockLeads, mockLandingPages, LeadItem, LeadStatus } from '@/lib/mock-data';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter, DialogClose } from "@/components/ui/dialog"; 

const leadStatuses: LeadStatus[] = ['New', 'Contacted', 'Qualified', 'Unqualified'];
const landingPageSources = ['all', ...new Set(mockLandingPages.map(lp => lp.name))];
const allSegments = ['all', ...new Set(mockLeads.flatMap(lead => lead.segments))];

export default function LeadInboxPage() {
  const [leads, setLeads] = useState<LeadItem[]>(mockLeads);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSource, setFilterSource] = useState('all');
  const [filterSegment, setFilterSegment] = useState('all');
  const [filterStatus, setFilterStatus] = useState<LeadStatus | 'all'>('all');
  const [selectedLead, setSelectedLead] = useState<LeadItem | null>(null); 
  const [isViewModalOpen, setIsViewModalOpen] = useState(false); 
  const { toast } = useToast();

  const filteredLeads = useMemo(() => {
    return leads
      .filter(lead => {
        const matchesSearch =
          lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          lead.phone.includes(searchTerm);
        const matchesSource = filterSource === 'all' || lead.sourcePageName === filterSource;
        const matchesSegment = filterSegment === 'all' || lead.segments.includes(filterSegment);
        const matchesStatus = filterStatus === 'all' || lead.status === filterStatus;
        return matchesSearch && matchesSource && matchesSegment && matchesStatus;
      })
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  }, [leads, searchTerm, filterSource, filterSegment, filterStatus]);

  const handleAssignToAgent = (leadId: string) => {
    toast({ title: "Mock Action", description: `Lead ${leadId} would be assigned to an agent.` });
  };

  const handleAddToEmailList = (leadId: string) => {
    toast({ title: "Mock Action", description: `Lead ${leadId} would be added to an email list.` });
  };

  const openViewModal = (lead: LeadItem) => {
    setSelectedLead(lead);
    setIsViewModalOpen(true);
  };

  const getStatusBadgeVariant = (status: LeadStatus) => {
    switch (status) {
      case 'New': return 'default'; 
      case 'Contacted': return 'secondary'; 
      case 'Qualified': return 'outline'; 
      case 'Unqualified': return 'destructive';
      default: return 'outline';
    }
  };
  

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><FontAwesomeIcon icon={faInbox} /> Recent Leads</CardTitle>
          <CardDescription>View, filter, and manage leads captured from marketing campaigns.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 items-end">
            <div className="relative">
              <Label htmlFor="marketing-search-leads">Search Leads</Label>
              <FontAwesomeIcon icon={faSearch} className="absolute left-2.5 top-[calc(50%+0.3rem)] -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="marketing-search-leads"
                type="search"
                placeholder="Name, email, phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8 w-full"
              />
            </div>
            <div>
              <Label htmlFor="marketing-filter-source">Source Page</Label>
              <Select value={filterSource} onValueChange={setFilterSource}>
                <SelectTrigger id="marketing-filter-source"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {landingPageSources.map(src => <SelectItem key={src} value={src}>{src === 'all' ? 'All Sources' : src}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="marketing-filter-segment">Segment Tag</Label>
              <Select value={filterSegment} onValueChange={setFilterSegment}>
                <SelectTrigger id="marketing-filter-segment"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {allSegments.map(seg => <SelectItem key={seg} value={seg}>{seg === 'all' ? 'All Segments' : seg}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="marketing-filter-status">Status</Label>
              <Select value={filterStatus} onValueChange={(val) => setFilterStatus(val as LeadStatus | 'all')}>
                <SelectTrigger id="marketing-filter-status"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  {leadStatuses.map(stat => <SelectItem key={stat} value={stat}>{stat}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>

          {filteredLeads.length > 0 ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Source Page</TableHead>
                    <TableHead>Segments</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Received</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredLeads.map((lead) => (
                    <TableRow key={lead.id}>
                      <TableCell className="font-medium">{lead.name}</TableCell>
                      <TableCell>
                        <div className="text-sm">{lead.email}</div>
                        <div className="text-xs text-muted-foreground">{lead.phone}</div>
                      </TableCell>
                      <TableCell className="text-xs">{lead.sourcePageName}</TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1 max-w-xs">
                          {lead.segments.map(seg => <Badge key={seg} variant="outline" className="text-xs">{seg}</Badge>)}
                        </div>
                      </TableCell>
                      <TableCell><Badge variant={getStatusBadgeVariant(lead.status)}>{lead.status}</Badge></TableCell>
                      <TableCell className="text-xs text-muted-foreground">{format(lead.timestamp, 'PP p')}</TableCell>
                      <TableCell className="text-right space-x-1 whitespace-nowrap">
                        <Button variant="ghost" size="sm" className="text-xs" onClick={() => openViewModal(lead)}><FontAwesomeIcon icon={faEye} className="mr-1 h-3 w-3" /> Details</Button>
                        <Button variant="outline" size="sm" className="text-xs" onClick={() => handleAssignToAgent(lead.id)}>
                          <FontAwesomeIcon icon={faUserCheck} className="mr-1.5 h-3 w-3"/> Assign (Mock)
                        </Button>
                        <Button variant="outline" size="sm" className="text-xs" onClick={() => handleAddToEmailList(lead.id)}>
                           <FontAwesomeIcon icon={faEnvelopeOpenText} className="mr-1.5 h-3 w-3"/> Add to List (Mock)
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-10">No leads found matching your criteria.</p>
          )}
        </CardContent>
      </Card>

      {/* View Lead Details Modal */}
      {selectedLead && (
        <Dialog open={isViewModalOpen} onOpenChange={setIsViewModalOpen}>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Lead Details: {selectedLead.name}</DialogTitle>
              <DialogDescription>Source: {selectedLead.sourcePageName} | Received: {format(selectedLead.timestamp, 'PPP p')}</DialogDescription>
            </DialogHeader>
            <div className="py-4 space-y-3 max-h-[60vh] overflow-y-auto pr-2">
              <div><strong>Name:</strong> {selectedLead.name}</div>
              <div><strong>Email:</strong> {selectedLead.email}</div>
              <div><strong>Phone:</strong> {selectedLead.phone}</div>
              <div className="flex items-center gap-2"><strong>Status:</strong> <Badge variant={getStatusBadgeVariant(selectedLead.status)}>{selectedLead.status}</Badge></div>
              <div className="flex flex-wrap items-center gap-2">
                <strong>Segments/Tags:</strong> 
                {selectedLead.segments.length > 0 ? selectedLead.segments.map(seg => <Badge key={seg} variant="secondary">{seg}</Badge>) : <span className="text-muted-foreground">None</span>}
              </div>
              {selectedLead.location && <div><strong>Location:</strong> {selectedLead.location}</div>}
              {selectedLead.budget && <div><strong>Budget:</strong> {selectedLead.budget}</div>}
              {selectedLead.preferredEstate && <div><strong>Preferred Estate:</strong> {selectedLead.preferredEstate}</div>}
              {selectedLead.message && (
                <div>
                  <strong>Message:</strong>
                  <p className="text-sm text-muted-foreground whitespace-pre-wrap bg-muted/50 p-2 rounded-md">{selectedLead.message}</p>
                </div>
              )}
            </div>
            <DialogFooter>
              <DialogClose asChild><Button variant="outline">Close</Button></DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
