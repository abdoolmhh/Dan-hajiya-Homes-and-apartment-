
'use client';

import React, { useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlusCircle, faBed, faBath, faSwimmingPool, faTree, faVectorSquare, faDollarSign, faMapMarkerAlt, faBuilding, faUserTie, faTags, faShieldAlt, faFileCirclePlus, faTrashAlt, faLink, faSitemap } from '@fortawesome/free-solid-svg-icons';
import type { Property, PlotStatus } from '@/lib/mock-data';
import { initialProperties, employeesMockData, mockBranches } from '@/lib/mock-data';

// Define Zod schema for validation, aligned with Property type
const documentSchema = z.object({
  type: z.string().min(1, "Document type is required"),
  link: z.string().url({ message: "Please enter a valid URL for the document link" }),
  status: z.string().optional(), // Optional status for consistency
});

const propertySchema = z.object({
  id: z.string().min(1, "Plot/Property ID is required"),
  name: z.string().min(1, "Property Name is required"),
  branchId: z.string().min(1, "Branch is required"), // NEW: Added branchId validation
  location: z.enum(['Idu', 'Orozo', 'Guzape 2', 'Katampe Hilltop', 'Katampe Extension', 'Kuje', 'Dan mama City', 'Unknown'], { required_error: "Location is required" }),
  propertyType: z.enum(['Duplex', 'Bungalow', 'Villa', 'Apartment', 'Plot'], { required_error: "Type is required" }),
  status: z.enum(['available', 'sold', 'reserved', 'for sale', 'for rent', 'Deposit Paid'], { required_error: "Status is required" }),
  price: z.coerce.number().min(0, "Price must be positive"),
  size: z.coerce.number().min(1, "Size (sqft) is required"),
  description: z.string().optional(),
  bedrooms: z.coerce.number().optional().nullable(),
  toilets: z.coerce.number().optional().nullable(),
  floors: z.coerce.number().optional().nullable(),
  pool: z.boolean().optional().default(false),
  parkAccess: z.boolean().optional().default(false),
  accessibilityFeatures: z.array(z.enum(['Smart IoT', 'Tennis Gate', 'Power Supply'])).optional().default([]),
  assignedAgent: z.string().optional().nullable(),
  dataAiHint: z.string().optional().nullable(),
  imageUrls: z.array(z.string().url()).optional().default([]),
  estateName: z.string().optional(),
  documents: z.array(documentSchema).optional().default([]),
});

type PropertyFormValues = z.infer<typeof propertySchema>;

interface AddPropertyFormProps {
    onPropertyAdd: (data: Property) => void;
    onClose?: () => void;
}

const uniqueLocations = ['Unknown', ...new Set(initialProperties.map(p => p.location).filter(Boolean))] as Property['location'][];
const propertyTypeOptions = ['Duplex', 'Bungalow', 'Villa', 'Apartment', 'Plot'] as Property['propertyType'][];
const statusOptions = ['available', 'sold', 'reserved', 'for sale', 'for rent', 'Deposit Paid'] as PlotStatus[];
const accessibilityFeatureOptions: Required<Property>['accessibilityFeatures'] = ['Smart IoT', 'Tennis Gate', 'Power Supply'];
const agentOptions = employeesMockData.filter(e => e.role.toLowerCase().includes('agent') || e.role.toLowerCase().includes('sales')).map(agent => ({ value: agent.id, label: agent.name }));
const documentTypeOptions = ['Deed Draft', 'Layout', 'Survey', 'Sale Agreement', 'Payment Receipt', 'RofO', 'Final Deed'];


export default function AddPropertyForm({ onPropertyAdd, onClose }: AddPropertyFormProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [newDocType, setNewDocType] = useState('');
  const [newDocLink, setNewDocLink] = useState('');

  const form = useForm<PropertyFormValues>({
    resolver: zodResolver(propertySchema),
    defaultValues: {
        id: '',
        name: '',
        branchId: '', // NEW: Default value for branch
        location: undefined,
        propertyType: undefined,
        status: 'available',
        price: 0,
        size: 0,
        description: '',
        bedrooms: undefined,
        toilets: undefined,
        floors: undefined,
        pool: false,
        parkAccess: false,
        accessibilityFeatures: [],
        assignedAgent: undefined,
        dataAiHint: undefined,
        imageUrls: [],
        estateName: '',
        documents: [],
    },
  });

  const { fields: documentsFields, append: appendDocument, remove: removeDocument } = useFieldArray({
    control: form.control,
    name: "documents",
  });

  const currentPropertyType = form.watch('propertyType');

  const handleAddDocumentToList = () => {
    if (newDocType.trim() && newDocLink.trim()) {
      if (!newDocLink.startsWith('http://') && !newDocLink.startsWith('https://')) {
        toast({ title: "Invalid Link", description: "Document link must be a valid URL (e.g., https://example.com/doc.pdf)", variant: "destructive" });
        return;
      }
      appendDocument({ type: newDocType, link: newDocLink, status: 'New' });
      setNewDocType('');
      setNewDocLink('');
      toast({ title: "Document Added to Form", description: "This document will be saved with the property." });
    } else {
      toast({ title: "Missing Information", description: "Please provide document type and link.", variant: "destructive" });
    }
  };

  const onSubmit = async (data: PropertyFormValues) => {
    setIsLoading(true);
    console.log("Adding property (mock):", data);

    await new Promise(resolve => setTimeout(resolve, 1000));

    const propertyData: Property = {
        ...data,
        bedrooms: data.bedrooms ?? undefined,
        toilets: data.toilets ?? undefined,
        floors: data.floors ?? undefined,
        assignedAgent: data.assignedAgent ?? undefined,
        dataAiHint: data.dataAiHint ?? undefined,
        estateName: data.estateName ?? undefined,
        documents: data.documents || [],
    };

    toast({
      title: "Property Added (Mock)",
      description: `Property/Plot ${data.id} - ${data.name} has been successfully added.`,
    });
    onPropertyAdd(propertyData);
    form.reset();
    setIsLoading(false);
    if (onClose) onClose();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 max-h-[70vh] overflow-y-auto pr-2">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField control={form.control} name="id" render={({ field }) => (<FormItem><FormLabel>Plot/Property ID *</FormLabel><FormControl><Input placeholder="e.g., A-12, VILLA-B3" {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="name" render={({ field }) => (<FormItem><FormLabel>Property Name *</FormLabel><FormControl><Input placeholder="e.g., Luxury 5 Bedroom Duplex" {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="branchId" render={({ field }) => (<FormItem><FormLabel className="flex items-center gap-1"><FontAwesomeIcon icon={faSitemap}/> Branch *</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select a branch" /></SelectTrigger></FormControl><SelectContent>{mockBranches.map(branch => <SelectItem key={branch.id} value={branch.id}>{branch.name}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="estateName" render={({ field }) => (<FormItem><FormLabel>Estate Name (Optional)</FormLabel><FormControl><Input placeholder="e.g., Dan Mama City Phase 1" {...field} value={field.value ?? ''} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="location" render={({ field }) => (<FormItem><FormLabel className="flex items-center gap-1"><FontAwesomeIcon icon={faMapMarkerAlt}/> Location *</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select location" /></SelectTrigger></FormControl><SelectContent>{uniqueLocations.map(loc => <SelectItem key={loc} value={loc}>{loc}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="propertyType" render={({ field }) => (<FormItem><FormLabel className="flex items-center gap-1"><FontAwesomeIcon icon={faBuilding}/> Type *</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger></FormControl><SelectContent>{propertyTypeOptions.map(type => <SelectItem key={type} value={type}>{type}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="status" render={({ field }) => (<FormItem><FormLabel>Status *</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger></FormControl><SelectContent>{statusOptions.map(stat => <SelectItem key={stat} value={stat}>{stat}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="price" render={({ field }) => (<FormItem><FormLabel className="flex items-center gap-1"><FontAwesomeIcon icon={faDollarSign} /> Price (NGN) *</FormLabel><FormControl><Input type="number" placeholder="e.g., 1500000" {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="size" render={({ field }) => (<FormItem><FormLabel className="flex items-center gap-1"><FontAwesomeIcon icon={faVectorSquare}/> Size (sqft) *</FormLabel><FormControl><Input type="number" placeholder="e.g., 550" {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="assignedAgent" render={({ field }) => (<FormItem><FormLabel className="flex items-center gap-1"><FontAwesomeIcon icon={faUserTie}/> Assigned Agent (Optional)</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value || undefined}><FormControl><SelectTrigger><SelectValue placeholder="Select agent" /></SelectTrigger></FormControl><SelectContent>{agentOptions.map(opt => <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>)} />
        </div>

         <FormField control={form.control} name="description" render={({ field }) => (<FormItem><FormLabel>Description (Optional)</FormLabel><FormControl><Textarea placeholder="Brief description of the property or plot..." {...field} value={field.value ?? ''} /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={form.control} name="dataAiHint" render={({ field }) => (<FormItem><FormLabel className="flex items-center gap-1"><FontAwesomeIcon icon={faTags}/> Image AI Hint (Optional)</FormLabel><FormControl><Input placeholder="e.g., modern kitchen, luxury bedroom" {...field} value={field.value ?? ''} /></FormControl><FormDescription>Keywords for AI image generation/search.</FormDescription><FormMessage /></FormItem>)} />

        {currentPropertyType !== 'Plot' && (
            <Card className="pt-4">
                <CardHeader className="p-0 px-6 pb-2">
                     <CardTitle className="text-base">House Amenities</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-2 md:grid-cols-3 gap-4">
                     <FormField control={form.control} name="bedrooms" render={({ field }) => (<FormItem><FormLabel className="flex items-center gap-1"><FontAwesomeIcon icon={faBed}/> Bedrooms</FormLabel><FormControl><Input type="number" placeholder="e.g., 4" {...field} value={field.value ?? ''} /></FormControl><FormMessage /></FormItem>)} />
                     <FormField control={form.control} name="toilets" render={({ field }) => (<FormItem><FormLabel className="flex items-center gap-1"><FontAwesomeIcon icon={faBath}/> Toilets</FormLabel><FormControl><Input type="number" placeholder="e.g., 3" {...field} value={field.value ?? ''} /></FormControl><FormMessage /></FormItem>)} />
                     <FormField control={form.control} name="floors" render={({ field }) => (<FormItem><FormLabel>Floors</FormLabel><FormControl><Input type="number" placeholder="e.g., 2" {...field} value={field.value ?? ''} /></FormControl><FormMessage /></FormItem>)} />
                      <FormField control={form.control} name="pool" render={({ field }) => (<FormItem className="flex flex-row items-center space-x-3 space-y-0 border p-3 rounded-md"><FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl><FormLabel className="font-normal flex items-center gap-1"><FontAwesomeIcon icon={faSwimmingPool}/> Pool</FormLabel></FormItem>)} />
                       <FormField control={form.control} name="parkAccess" render={({ field }) => (<FormItem className="flex flex-row items-center space-x-3 space-y-0 border p-3 rounded-md"><FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl><FormLabel className="font-normal flex items-center gap-1"><FontAwesomeIcon icon={faTree}/> Park Access</FormLabel></FormItem>)} />
                </CardContent>
            </Card>
        )}

        <div>
            <FormLabel className="flex items-center gap-1"><FontAwesomeIcon icon={faShieldAlt}/> Accessibility Features</FormLabel>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-2 mt-2 border p-3 rounded-md">
                {accessibilityFeatureOptions.map((feature) => (
                    <FormField
                        key={feature}
                        control={form.control}
                        name="accessibilityFeatures"
                        render={({ field }) => {
                            return (
                            <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                <FormControl>
                                <Checkbox
                                    checked={field.value?.includes(feature)}
                                    onCheckedChange={(checked) => {
                                    return checked
                                        ? field.onChange([...(field.value || []), feature])
                                        : field.onChange(
                                            (field.value || []).filter(
                                            (value) => value !== feature
                                            )
                                        )
                                    }}
                                />
                                </FormControl>
                                <FormLabel className="font-normal">{feature}</FormLabel>
                            </FormItem>
                            )
                        }}
                    />
                ))}
            </div>
            <FormMessage />
        </div>
        
        <Card className="pt-4 mt-4">
            <CardHeader className="p-0 px-6 pb-2"><CardTitle className="text-base">Property Documents</CardTitle></CardHeader>
            <CardContent>
                <div className="space-y-2 mb-4">
                    <Label htmlFor="newDocType-add">New Document Type</Label>
                    <Select value={newDocType} onValueChange={setNewDocType}>
                        <SelectTrigger id="newDocType-add"><SelectValue placeholder="Select document type" /></SelectTrigger>
                        <SelectContent>{documentTypeOptions.map(type => <SelectItem key={type} value={type}>{type}</SelectItem>)}</SelectContent>
                    </Select>
                    <Label htmlFor="newDocLink-add">Document Link (URL)</Label>
                    <Input id="newDocLink-add" value={newDocLink} onChange={(e) => setNewDocLink(e.target.value)} placeholder="https://example.com/document.pdf" />
                    <Button type="button" size="sm" onClick={handleAddDocumentToList} disabled={!newDocType || !newDocLink}>
                        <FontAwesomeIcon icon={faFileCirclePlus} className="mr-2" /> Add Document to Property
                    </Button>
                </div>

                {documentsFields.length > 0 && (
                    <div className="space-y-2">
                        <Label>Documents to be added:</Label>
                        <ul className="list-disc pl-5 space-y-1 text-sm">
                            {documentsFields.map((docField, index) => (
                                <li key={docField.id} className="flex items-center justify-between">
                                    <span>
                                        {docField.type}: <a href={docField.link} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline truncate max-w-xs inline-block"><FontAwesomeIcon icon={faLink} className="mr-1" />{docField.link}</a>
                                    </span>
                                    <Button type="button" variant="ghost" size="icon" className="h-6 w-6 text-destructive" onClick={() => removeDocument(index)}>
                                        <FontAwesomeIcon icon={faTrashAlt} className="h-3 w-3" />
                                    </Button>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
                 {documentsFields.length === 0 && <p className="text-xs text-muted-foreground">No documents added yet.</p>}
            </CardContent>
        </Card>

        <div className="space-y-2 mt-4">
            <Label htmlFor="images">Images (Optional)</Label>
            <Input id="images" type="file" multiple disabled />
            <FormDescription>Upload images. Max 5 files. (Upload functionality is mocked).</FormDescription>
        </div>

        <div className="flex justify-end gap-2 pt-4">
             {onClose && <Button type="button" variant="outline" onClick={onClose} disabled={isLoading}>Cancel</Button>}
            <Button type="submit" disabled={isLoading}>
                {isLoading ? 'Adding...' : <><FontAwesomeIcon icon={faPlusCircle} className="mr-2"/> Add Property</>}
            </Button>
        </div>
      </form>
    </Form>
  );
}
