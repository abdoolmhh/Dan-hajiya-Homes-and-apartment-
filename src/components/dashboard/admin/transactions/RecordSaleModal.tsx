
'use client';

import React, { useState, useEffect } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea"; // If needed for notes
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlusCircle, faFileCirclePlus, faTrashAlt, faLink } from '@fortawesome/free-solid-svg-icons';
import type { Property, Employee, SalesTransaction } from '@/lib/mock-data';

const documentSchema = z.object({
  type: z.string().min(1, "Document type is required"),
  link: z.string().url({ message: "Please enter a valid URL." }),
});

// Schema for the form
const saleSchema = z.object({
  clientName: z.string().min(1, "Client name is required"),
  propertyId: z.string().min(1, "Property selection is required"),
  saleDate: z.string().min(1, "Sale date is required"), // Will be YYYY-MM-DD from date input
  totalAmount: z.coerce.number().min(0, "Total amount must be positive"),
  amountPaid: z.coerce.number().min(0, "Amount paid must be positive"),
  paymentStatus: z.enum(['Deposit Paid', 'Full Payment', 'Pending Balance', 'Payment Complete'], { required_error: "Payment status is required" }),
  agentId: z.string().min(1, "Agent selection is required"),
  transactionDocuments: z.array(documentSchema).optional().default([]),
});

type SaleFormValues = z.infer<typeof saleSchema>;

interface RecordSaleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRecordSale: (data: Omit<SalesTransaction, 'id' | 'agentName' | 'propertyName'>) => void;
  availableProperties: Property[];
  agents: Employee[];
}

const documentTypeOptions = ['Sale Agreement', 'Payment Receipt', 'RofO', 'Final Deed', 'Offer Letter'];

export default function RecordSaleModal({ isOpen, onClose, onRecordSale, availableProperties, agents }: RecordSaleModalProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedPropertyPrice, setSelectedPropertyPrice] = useState<number | null>(null);

  const [newDocType, setNewDocType] = useState('');
  const [newDocLink, setNewDocLink] = useState('');


  const form = useForm<SaleFormValues>({
    resolver: zodResolver(saleSchema),
    defaultValues: {
      clientName: '',
      propertyId: '',
      saleDate: new Date().toISOString().split('T')[0], // Default to today
      totalAmount: 0,
      amountPaid: 0,
      paymentStatus: undefined,
      agentId: '',
      transactionDocuments: [],
    },
  });

  const { fields: documentsFields, append: appendDocument, remove: removeDocument } = useFieldArray({
    control: form.control,
    name: "transactionDocuments",
  });
  
  const watchedPropertyId = form.watch("propertyId");

  useEffect(() => {
    if (watchedPropertyId) {
      const property = availableProperties.find(p => p.id === watchedPropertyId);
      if (property) {
        form.setValue("totalAmount", property.price);
        setSelectedPropertyPrice(property.price);
      } else {
        form.setValue("totalAmount", 0);
        setSelectedPropertyPrice(null);
      }
    } else {
        form.setValue("totalAmount", 0);
        setSelectedPropertyPrice(null);
    }
  }, [watchedPropertyId, availableProperties, form]);


  const handleAddDocumentToList = () => {
    if (newDocType.trim() && newDocLink.trim()) {
      if (!newDocLink.startsWith('http://') && !newDocLink.startsWith('https://')) {
        toast({ title: "Invalid Link", description: "Document link must be a valid URL.", variant: "destructive" });
        return;
      }
      appendDocument({ type: newDocType, link: newDocLink });
      setNewDocType('');
      setNewDocLink('');
      toast({ title: "Document Added to Form", description: "This document will be recorded with the sale." });
    } else {
      toast({ title: "Missing Information", description: "Please provide document type and link.", variant: "destructive" });
    }
  };


  const onSubmit = async (data: SaleFormValues) => {
    setIsLoading(true);
    
    // Ensure amountPaid is not greater than totalAmount
    if (data.amountPaid > data.totalAmount) {
        toast({ title: "Validation Error", description: "Amount paid cannot exceed total amount.", variant: "destructive" });
        setIsLoading(false);
        return;
    }

    // Validate payment status consistency
    if (data.paymentStatus === 'Full Payment' || data.paymentStatus === 'Payment Complete') {
        if (data.amountPaid < data.totalAmount) {
            toast({ title: "Validation Error", description: "For 'Full Payment' or 'Payment Complete' status, amount paid must equal total amount.", variant: "destructive" });
            setIsLoading(false);
            return;
        }
    }
     if (data.paymentStatus === 'Deposit Paid' && data.amountPaid >= data.totalAmount) {
        toast({ title: "Validation Error", description: "For 'Deposit Paid' status, amount paid should be less than total amount.", variant: "destructive" });
        setIsLoading(false);
        return;
    }


    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API call
    
    onRecordSale({
        clientId: `client_${data.clientName.replace(/\s+/g, '_').toLowerCase()}`, // Mock client ID
        clientName: data.clientName,
        propertyId: data.propertyId,
        // propertyName will be added by the parent
        estateName: availableProperties.find(p => p.id === data.propertyId)?.estateName || 'Unknown Estate',
        amountPaid: data.amountPaid,
        totalAmount: data.totalAmount,
        paymentStatus: data.paymentStatus,
        saleDate: data.saleDate,
        agentId: data.agentId,
        // agentName will be added by the parent
        transactionDocuments: data.transactionDocuments.map(doc => ({...doc, status: 'Uploaded'})) // Add default status
    });
    setIsLoading(false);
    form.reset();
    onClose(); // Close modal after successful recording
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if (!open) { form.reset(); onClose(); } }}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Record New Sale Transaction</DialogTitle>
          <DialogDescription>Enter the details of the property sale.</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 max-h-[70vh] overflow-y-auto p-1 pr-3">
            <FormField control={form.control} name="clientName" render={({ field }) => (
                <FormItem><FormLabel>Client Name *</FormLabel><FormControl><Input placeholder="Enter client's full name" {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
            
            <FormField control={form.control} name="propertyId" render={({ field }) => (
                <FormItem><FormLabel>Property *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select property/plot" /></SelectTrigger></FormControl>
                        <SelectContent>{availableProperties.map(prop => <SelectItem key={prop.id} value={prop.id}>{prop.name} ({prop.id}) - NGN {prop.price.toLocaleString()}</SelectItem>)}</SelectContent>
                    </Select><FormMessage />
                </FormItem>
            )}/>

            <FormField control={form.control} name="totalAmount" render={({ field }) => (
                <FormItem><FormLabel>Total Sale Amount (NGN) *</FormLabel><FormControl><Input type="number" placeholder="Auto-filled or enter amount" {...field} /></FormControl><FormMessage /></FormItem>
            )}/>

            <FormField control={form.control} name="amountPaid" render={({ field }) => (
                <FormItem><FormLabel>Amount Paid (NGN) *</FormLabel><FormControl><Input type="number" placeholder="Enter amount paid" {...field} /></FormControl><FormMessage /></FormItem>
            )}/>

            <FormField control={form.control} name="paymentStatus" render={({ field }) => (
                <FormItem><FormLabel>Payment Status *</FormLabel>
                     <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select payment status" /></SelectTrigger></FormControl>
                        <SelectContent>{['Deposit Paid', 'Full Payment', 'Pending Balance', 'Payment Complete'].map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
                    </Select><FormMessage />
                </FormItem>
            )}/>

            <FormField control={form.control} name="agentId" render={({ field }) => (
                <FormItem><FormLabel>Assigned Agent *</FormLabel>
                     <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select agent" /></SelectTrigger></FormControl>
                        <SelectContent>{agents.map(agent => <SelectItem key={agent.id} value={agent.id}>{agent.name}</SelectItem>)}</SelectContent>
                    </Select><FormMessage />
                </FormItem>
            )}/>
            
            <FormField control={form.control} name="saleDate" render={({ field }) => (
                <FormItem><FormLabel>Sale Date *</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem>
            )}/>

            <div>
                <FormLabel className="text-sm font-medium">Transaction Documents</FormLabel>
                 <div className="space-y-2 mt-1 p-3 border rounded-md">
                    <Label htmlFor="newDocType-sale" className="text-xs">New Document Type</Label>
                    <Select value={newDocType} onValueChange={setNewDocType}>
                        <SelectTrigger id="newDocType-sale"><SelectValue placeholder="Select document type" /></SelectTrigger>
                        <SelectContent>{documentTypeOptions.map(type => <SelectItem key={type} value={type}>{type}</SelectItem>)}</SelectContent>
                    </Select>
                    <Label htmlFor="newDocLink-sale" className="text-xs">Document Link (URL)</Label>
                    <Input id="newDocLink-sale" value={newDocLink} onChange={(e) => setNewDocLink(e.target.value)} placeholder="https://example.com/document.pdf" />
                    <Button type="button" size="sm" onClick={handleAddDocumentToList} variant="outline" disabled={!newDocType || !newDocLink}>
                        <FontAwesomeIcon icon={faFileCirclePlus} className="mr-2" /> Add Document
                    </Button>
                </div>

                {documentsFields.length > 0 && (
                    <div className="mt-2 space-y-1">
                        <Label className="text-xs">Documents to be added:</Label>
                        <ul className="list-disc pl-5 space-y-1 text-xs">
                            {documentsFields.map((docField, index) => (
                                <li key={docField.id} className="flex items-center justify-between">
                                    <span className="truncate max-w-[80%]">
                                        {docField.type}: <a href={docField.link} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline"><FontAwesomeIcon icon={faLink} className="mr-1" />{docField.link}</a>
                                    </span>
                                    <Button type="button" variant="ghost" size="icon" className="h-5 w-5 text-destructive" onClick={() => removeDocument(index)}>
                                        <FontAwesomeIcon icon={faTrashAlt} className="h-3 w-3" />
                                    </Button>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>


            <DialogFooter className="pt-4">
              <DialogClose asChild><Button type="button" variant="outline" onClick={() => { form.reset(); onClose(); }}>Cancel</Button></DialogClose>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? 'Recording...' : <><FontAwesomeIcon icon={faPlusCircle} className="mr-2"/> Record Sale</>}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

    