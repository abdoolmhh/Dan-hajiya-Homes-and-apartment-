
'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFileInvoiceDollar, faFilter, faEdit, faUpload, faFilePdf, faCalendarDays, faUserTie, faBuilding, faPlusCircle } from "@fortawesome/free-solid-svg-icons";
import { mockSalesTransactions, SalesTransaction, employeesMockData, initialProperties, Property, PlotStatus } from '@/lib/mock-data';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DatePickerWithRange } from "@/components/ui/date-range-picker";
import type { DateRange } from "react-day-picker";
import { format, parseISO, isWithinInterval, startOfDay, endOfDay } from 'date-fns';
import { useToast } from "@/hooks/use-toast";
import { Label } from '@/components/ui/label';
import RecordSaleModal from '@/components/dashboard/admin/transactions/RecordSaleModal'; // New Import

type PaymentStatus = SalesTransaction['paymentStatus'];
const paymentStatuses: PaymentStatus[] = ['Deposit Paid', 'Full Payment', 'Pending Balance', 'Payment Complete'];

const getUniqueValues = (data: SalesTransaction[], key: keyof SalesTransaction): string[] => {
    return ['all', ...new Set(data.map(item => String(item[key])))];
};


export default function AdminTransactionsPage() {
  const [transactions, setTransactions] = useState<SalesTransaction[]>(mockSalesTransactions);
  const [properties, setProperties] = useState<Property[]>(initialProperties); // Manage properties locally for status updates
  const { toast } = useToast();

  const [filterEstate, setFilterEstate] = useState<string>('all');
  const [filterDateRange, setFilterDateRange] = useState<DateRange | undefined>(undefined);
  const [filterAgentId, setFilterAgentId] = useState<string>('all');
  const [filterPaymentStatus, setFilterPaymentStatus] = useState<PaymentStatus | 'all'>('all');
  const [isRecordSaleModalOpen, setIsRecordSaleModalOpen] = useState(false);

  const uniqueEstates = useMemo(() => {
      const estatesFromTransactions = getUniqueValues(transactions, 'estateName');
      const estatesFromProperties = ['all', ...new Set(properties.map(p => p.estateName).filter(Boolean))] as string[];
      return [...new Set([...estatesFromTransactions, ...estatesFromProperties])];
  }, [transactions, properties]);

  const uniqueAgents = useMemo(() => {
      const agentMap = new Map(employeesMockData.map(agent => [agent.id, agent.name]));
      const agentIdsInTransactions = new Set(transactions.map(item => item.agentId));
      const allAgentOptions = employeesMockData
        .filter(emp => emp.role.toLowerCase().includes('agent'))
        .map(emp => ({ value: emp.id, label: emp.name }));
      
      const transactionAgents = Array.from(agentIdsInTransactions).map(id => ({
          value: id,
          label: agentMap.get(id) || id
      }));
      
      const combinedAgents = [...allAgentOptions, ...transactionAgents];
      const uniqueAgentValues = new Map(combinedAgents.map(agent => [agent.value, agent.label]));
      
      return ['all', ...Array.from(uniqueAgentValues.entries()).map(([value, label]) => ({ value, label }))]  as ({ value: string; label: string; } | string)[];
  }, [transactions]);


  const filteredTransactions = useMemo(() => {
    return transactions.filter(transaction => {
      const matchesEstate = filterEstate === 'all' || transaction.estateName === filterEstate;
      
      let agentToFilter = filterAgentId;
      if (typeof filterAgentId === 'object' && filterAgentId !== null && 'value' in filterAgentId) {
        agentToFilter = filterAgentId.value;
      }
      const matchesAgent = agentToFilter === 'all' || transaction.agentId === agentToFilter;

      const matchesPaymentStatus = filterPaymentStatus === 'all' || transaction.paymentStatus === filterPaymentStatus;

      let matchesDate = true;
      if (filterDateRange?.from && filterDateRange?.to) {
        try {
            const saleDate = parseISO(transaction.saleDate);
            matchesDate = isWithinInterval(saleDate, { start: startOfDay(filterDateRange.from), end: endOfDay(filterDateRange.to) });
        } catch (e) {
            console.error("Error parsing sale date for filtering:", transaction.saleDate, e);
            matchesDate = false; 
        }
      } else if (filterDateRange?.from) {
         try {
            const saleDate = parseISO(transaction.saleDate);
            matchesDate = isWithinInterval(saleDate, { start: startOfDay(filterDateRange.from), end: endOfDay(filterDateRange.from) });
        } catch (e) {
            console.error("Error parsing sale date for filtering:", transaction.saleDate, e);
            matchesDate = false;
        }
      }
      return matchesEstate && matchesAgent && matchesPaymentStatus && matchesDate;
    }).sort((a, b) => parseISO(b.saleDate).getTime() - parseISO(a.saleDate).getTime());
  }, [transactions, filterEstate, filterDateRange, filterAgentId, filterPaymentStatus]);

  const handleMockUpdateStatus = (transactionId: string) => {
    toast({ title: "Mock Update", description: `Status update for transaction ${transactionId} would be handled here.` });
  };

  const handleMockUploadDocs = (transactionId: string) => {
    toast({ title: "Mock Upload", description: `Document upload for transaction ${transactionId} would be handled here.` });
  };

  const handleExportReport = () => {
    toast({ title: "Export Initiated (Mock)", description: "Sales report export would start shortly." });
  };
  
  const getStatusBadgeVariant = (status: PaymentStatus) => {
    switch (status) {
      case 'Payment Complete':
      case 'Full Payment':
        return 'default'; 
      case 'Deposit Paid':
        return 'secondary'; 
      case 'Pending Balance':
        return 'outline'; 
      default:
        return 'outline';
    }
  };

  const handleRecordSale = (newSaleData: Omit<SalesTransaction, 'id' | 'agentName' | 'propertyName'>) => {
    const agent = employeesMockData.find(emp => emp.id === newSaleData.agentId);
    const property = properties.find(p => p.id === newSaleData.propertyId);

    if (!agent || !property) {
        toast({ title: "Error", description: "Invalid agent or property selected.", variant: "destructive" });
        return;
    }

    const newTransaction: SalesTransaction = {
        ...newSaleData,
        id: `sale_${Date.now()}`,
        agentName: agent.name,
        propertyName: property.name,
        // totalAmount is already in newSaleData from the form
    };
    setTransactions(prev => [newTransaction, ...prev]);

    // Update property status
    setProperties(prevProps => prevProps.map(p => {
        if (p.id === newSaleData.propertyId) {
            let newStatus: PlotStatus = p.status;
            if (newSaleData.paymentStatus === 'Full Payment' || newSaleData.paymentStatus === 'Payment Complete') {
                newStatus = 'sold';
            } else if (newSaleData.paymentStatus === 'Deposit Paid') {
                newStatus = 'reserved'; // Or 'Deposit Paid' if you add that to PlotStatus
            }
            return { ...p, status: newStatus, assignedAgent: newSaleData.agentId };
        }
        return p;
    }));

    toast({ title: "Sale Recorded", description: `Sale of ${property.name} to ${newSaleData.clientName} recorded successfully.` });
    setIsRecordSaleModalOpen(false);
  };


  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <CardTitle className="flex items-center gap-2">
              <FontAwesomeIcon icon={faFileInvoiceDollar} /> Sales & Transactions
            </CardTitle>
            <CardDescription>View and manage all client property sales and payment statuses.</CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Button onClick={() => setIsRecordSaleModalOpen(true)} variant="default">
                 <FontAwesomeIcon icon={faPlusCircle} className="mr-2" /> Record New Sale
            </Button>
            <Button onClick={handleExportReport} variant="outline">
              <FontAwesomeIcon icon={faFilePdf} className="mr-2" /> Export Report (Mock)
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="mb-6 p-4 border rounded-lg space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
              <div>
                <Label htmlFor="filter-estate">Estate</Label>
                <Select value={filterEstate} onValueChange={setFilterEstate}>
                  <SelectTrigger id="filter-estate"><SelectValue placeholder="All Estates" /></SelectTrigger>
                  <SelectContent>
                    {uniqueEstates.map(estate => (
                      <SelectItem key={estate} value={estate}>{estate === 'all' ? 'All Estates' : estate}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="filter-agent">Agent</Label>
                <Select 
                    value={typeof filterAgentId === 'string' ? filterAgentId : filterAgentId?.value}
                    onValueChange={(value) => setFilterAgentId(value)}
                >
                  <SelectTrigger id="filter-agent"><SelectValue placeholder="All Agents" /></SelectTrigger>
                  <SelectContent>
                    {uniqueAgents.map(agent => (
                      <SelectItem 
                        key={typeof agent === 'string' ? agent : agent.value} 
                        value={typeof agent === 'string' ? agent : agent.value}
                      >
                        {typeof agent === 'string' ? (agent === 'all' ? 'All Agents' : agent) : agent.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="filter-payment-status">Payment Status</Label>
                <Select value={filterPaymentStatus} onValueChange={(val) => setFilterPaymentStatus(val as PaymentStatus | 'all')}>
                  <SelectTrigger id="filter-payment-status"><SelectValue placeholder="All Statuses" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    {paymentStatuses.map(status => (
                      <SelectItem key={status} value={status}>{status}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="filter-date-range">Date Range</Label>
                <DatePickerWithRange id="filter-date-range" date={filterDateRange} onDateChange={setFilterDateRange} className="w-full" />
              </div>
            </div>
          </div>

          {filteredTransactions.length > 0 ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Client</TableHead>
                    <TableHead>Property</TableHead>
                    <TableHead>Estate</TableHead>
                    <TableHead>Amount Paid (NGN)</TableHead>
                    <TableHead>Total (NGN)</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Agent</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Docs</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTransactions.map((transaction) => (
                    <TableRow key={transaction.id}>
                      <TableCell className="font-medium">{transaction.clientName}</TableCell>
                      <TableCell className="text-xs">{transaction.propertyName} ({transaction.propertyId})</TableCell>
                      <TableCell className="text-xs">{transaction.estateName}</TableCell>
                      <TableCell>{transaction.amountPaid.toLocaleString()}</TableCell>
                      <TableCell>{transaction.totalAmount.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusBadgeVariant(transaction.paymentStatus)}>{transaction.paymentStatus}</Badge>
                      </TableCell>
                      <TableCell className="text-xs">{transaction.agentName}</TableCell>
                      <TableCell className="text-xs">{format(parseISO(transaction.saleDate), 'MMM dd, yyyy')}</TableCell>
                      <TableCell className="text-center">
                           {transaction.transactionDocuments && transaction.transactionDocuments.length > 0 ? (
                             <Badge variant="outline">
                               <FontAwesomeIcon icon={faFilePdf} className="mr-1 h-3 w-3" />
                               {transaction.transactionDocuments.length}
                             </Badge>
                           ) : (
                             <span className="text-xs text-muted-foreground">-</span>
                           )}
                        </TableCell>
                      <TableCell className="text-right space-x-1 whitespace-nowrap">
                        <Button variant="ghost" size="sm" className="text-xs" onClick={() => handleMockUpdateStatus(transaction.id)}>
                          <FontAwesomeIcon icon={faEdit} className="mr-1 h-3 w-3" /> Update Status
                        </Button>
                        <Button variant="ghost" size="sm" className="text-xs" onClick={() => handleMockUploadDocs(transaction.id)}>
                          <FontAwesomeIcon icon={faUpload} className="mr-1 h-3 w-3" /> Upload Docs
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-10">No transactions found matching your filters.</p>
          )}
        </CardContent>
      </Card>
       {isRecordSaleModalOpen && (
        <RecordSaleModal
            isOpen={isRecordSaleModalOpen}
            onClose={() => setIsRecordSaleModalOpen(false)}
            onRecordSale={handleRecordSale}
            availableProperties={properties.filter(p => p.status === 'available' || p.status === 'for sale' || p.status === 'for rent')}
            agents={employeesMockData.filter(emp => emp.role.toLowerCase().includes('agent'))}
        />
      )}
    </div>
  );
}

    
