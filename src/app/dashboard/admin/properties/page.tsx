
'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlusCircle, faEdit, faTrashAlt, faFilter, faHouse, faWarehouse, faDollarSign, faTag, faSearch, faListAlt, faMoneyBillWave, faChartPie, faFileLines, faSitemap } from '@fortawesome/free-solid-svg-icons';
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from "@/components/ui/dialog";
import AddPropertyForm from '@/components/dashboard/admin/properties/AddPropertyForm';
import EditPropertyForm from '@/components/dashboard/admin/properties/EditPropertyForm';
import { Property, initialProperties, kpiMockData, PlotStatus, mockBranches, Branch } from '@/lib/mock-data';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import LeadCaptureModal from '@/components/dashboard/shared/LeadCaptureModal';
import { useToast } from "@/hooks/use-toast";

const locations = ['all', ...new Set(initialProperties.map(p => p.location).filter(Boolean))] as ('all' | Property['location'])[];
const propertyTypes = ['all', ...new Set(initialProperties.map(p => p.propertyType).filter(Boolean))] as ('all' | Property['propertyType'])[];
const bedroomOptions = ['all', '2', '3', '4', '5', '6+'];
const accessibilityFeaturesOptions: Required<Property['accessibilityFeatures']> = ['Smart IoT', 'Tennis Gate', 'Power Supply'];


export default function PropertiesManagementPage() {
  const [properties, setProperties] = useState<Property[]>(initialProperties);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);
  const [selectedPropertyForLead, setSelectedPropertyForLead] = useState<Property | null>(null);
  const { toast } = useToast();

  const [filterLocation, setFilterLocation] = useState<'all' | Property['location']>('all');
  const [filterPropertyType, setFilterPropertyType] = useState<'all' | Property['propertyType']>('all');
  const [filterBedrooms, setFilterBedrooms] = useState<string>('all');
  const [filterPriceRange, setFilterPriceRange] = useState<[number, number]>([0, 300000000]);
  const [filterAccessibility, setFilterAccessibility] = useState<string[]>([]);
  const [filterBranch, setFilterBranch] = useState<string>('all'); // NEW: Branch filter state

  const handlePropertyAdd = (newPropertyData: Property) => {
      setProperties(prev => [newPropertyData, ...prev]);
      setIsAddModalOpen(false);
  };

  const handleOpenEditModal = (property: Property) => {
    setEditingProperty(property);
    setIsEditModalOpen(true);
  };

  const handlePropertyUpdate = (updatedPropertyData: Property) => {
    setProperties(prev => prev.map(p => p.id === updatedPropertyData.id ? updatedPropertyData : p));
    toast({
        title: "Property Updated",
        description: `Property ${updatedPropertyData.id} - ${updatedPropertyData.name} has been updated.`,
    });
    setIsEditModalOpen(false);
    setEditingProperty(null);
  };

  const handleDeleteProperty = (propertyId: string) => {
    setProperties(prev => prev.filter(p => p.id !== propertyId));
    toast({
        title: "Property Deleted (Mock)",
        description: `Property ${propertyId} has been removed.`,
        variant: "destructive"
    });
  };


  const handleOpenLeadModal = (property: Property) => {
    setSelectedPropertyForLead(property);
    setIsLeadModalOpen(true);
  };

  const filteredProperties = useMemo(() => {
    return properties.filter(prop => {
        const nameMatch = prop.name ? prop.name.toLowerCase().includes(searchTerm.toLowerCase()) : false;
        const idMatch = prop.id ? prop.id.toLowerCase().includes(searchTerm.toLowerCase()) : false;
        const locationMatch = prop.location ? prop.location.toLowerCase().includes(searchTerm.toLowerCase()) : false;
        const typeMatch = prop.propertyType ? prop.propertyType.toLowerCase().includes(searchTerm.toLowerCase()) : false;
        const statusMatch = prop.status ? prop.status.toLowerCase().includes(searchTerm.toLowerCase()) : false;
        const estateMatch = prop.estateName ? prop.estateName.toLowerCase().includes(searchTerm.toLowerCase()) : false;

        const matchesSearch = nameMatch || idMatch || locationMatch || typeMatch || statusMatch || estateMatch;
        const matchesBranch = filterBranch === 'all' || prop.branchId === filterBranch; // NEW: Branch filter logic
        const matchesLocation = filterLocation === 'all' || prop.location === filterLocation;
        const matchesPropertyType = filterPropertyType === 'all' || prop.propertyType === filterPropertyType;
        const matchesBedrooms = filterBedrooms === 'all' ||
                                (filterBedrooms === '6+' && (prop.bedrooms || 0) >= 6) ||
                                (prop.bedrooms && prop.bedrooms.toString() === filterBedrooms);
        const matchesPrice = prop.price >= filterPriceRange[0] && prop.price <= filterPriceRange[1];
        const matchesAccessibility = filterAccessibility.length === 0 ||
                                    (prop.accessibilityFeatures && filterAccessibility.every(feat => prop.accessibilityFeatures!.includes(feat as any)));

        return matchesSearch && matchesBranch && matchesLocation && matchesPropertyType && matchesBedrooms && matchesPrice && matchesAccessibility;
    });
  }, [properties, searchTerm, filterLocation, filterPropertyType, filterBedrooms, filterPriceRange, filterAccessibility, filterBranch]);


   const getStatusBadgeVariant = (status: Property['status']) => {
    switch (status) {
      case 'available':
      case 'for sale':
      case 'for rent':
        return 'default';
      case 'sold': return 'destructive';
      case 'reserved':
      case 'Deposit Paid':
        return 'secondary';
      default: return 'outline';
    }
  };

  const { totalListings, totalSold, totalIncome, availableInventory } = kpiMockData;

  return (
    <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card><CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2"><CardTitle className="text-sm font-medium">Total Listings</CardTitle><FontAwesomeIcon icon={faListAlt} className="h-4 w-4 text-muted-foreground" /></CardHeader><CardContent><div className="text-2xl font-bold">{properties.length}</div></CardContent></Card>
            <Card><CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2"><CardTitle className="text-sm font-medium">Total Sold</CardTitle><FontAwesomeIcon icon={faTag} className="h-4 w-4 text-muted-foreground" /></CardHeader><CardContent><div className="text-2xl font-bold">{properties.filter(p => p.status === 'sold').length}</div></CardContent></Card>
            <Card><CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2"><CardTitle className="text-sm font-medium">Total Income (Est. Sold)</CardTitle><FontAwesomeIcon icon={faMoneyBillWave} className="h-4 w-4 text-muted-foreground" /></CardHeader><CardContent><div className="text-2xl font-bold">₦{properties.filter(p => p.status === 'sold').reduce((sum, p) => sum + p.price, 0).toLocaleString()}</div></CardContent></Card>
            <Card><CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2"><CardTitle className="text-sm font-medium">Available Inventory</CardTitle><FontAwesomeIcon icon={faChartPie} className="h-4 w-4 text-muted-foreground" /></CardHeader><CardContent><div className="text-2xl font-bold">{properties.filter(p => p.status === 'available' || p.status === 'for sale' || p.status === 'for rent').length}</div></CardContent></Card>
        </div>


      <Card>
        <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <CardTitle>Properties & Plots Management</CardTitle>
            <CardDescription>View, add, and manage all properties and plots in the system.</CardDescription>
          </div>
          <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
            <DialogTrigger asChild>
               <Button><FontAwesomeIcon icon={faPlusCircle} className="mr-2 h-4 w-4" /> Add New Property/Plot</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add New Property or Plot</DialogTitle>
                <DialogDescription>Fill in the details for the new listing.</DialogDescription>
              </DialogHeader>
               <AddPropertyForm onPropertyAdd={handlePropertyAdd} onClose={() => setIsAddModalOpen(false)} />
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
           <div className="mb-6 p-4 border rounded-lg space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 items-end">
                    <div><Label htmlFor="search-term">Search</Label><div className="relative"><FontAwesomeIcon icon={faSearch} className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" /><Input id="search-term" type="search" placeholder="ID, Name, Estate, Location..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-8 w-full"/></div></div>
                    <div><Label htmlFor="filter-branch">Branch</Label><Select value={filterBranch} onValueChange={setFilterBranch}><SelectTrigger id="filter-branch"><SelectValue placeholder="All Branches"/></SelectTrigger><SelectContent><SelectItem value="all">All Branches</SelectItem>{mockBranches.map(branch => <SelectItem key={branch.id} value={branch.id}>{branch.name}</SelectItem>)}</SelectContent></Select></div>
                    <div><Label htmlFor="filter-location">Location</Label><Select value={filterLocation} onValueChange={(value) => setFilterLocation(value as any)}><SelectTrigger id="filter-location"><SelectValue /></SelectTrigger><SelectContent>{locations.map(loc => <SelectItem key={loc} value={loc}>{loc === 'all' ? 'All Locations' : loc}</SelectItem>)}</SelectContent></Select></div>
                    <div><Label htmlFor="filter-type">Type</Label><Select value={filterPropertyType} onValueChange={(value) => setFilterPropertyType(value as any)}><SelectTrigger id="filter-type"><SelectValue /></SelectTrigger><SelectContent>{propertyTypes.map(type => <SelectItem key={type} value={type}>{type === 'all' ? 'All Types' : type}</SelectItem>)}</SelectContent></Select></div>
                    <div><Label htmlFor="filter-bedrooms">Bedrooms</Label><Select value={filterBedrooms} onValueChange={setFilterBedrooms}><SelectTrigger id="filter-bedrooms"><SelectValue /></SelectTrigger><SelectContent>{bedroomOptions.map(opt => <SelectItem key={opt} value={opt}>{opt === 'all' ? 'Any Bedrooms' : `${opt} BHK`}</SelectItem>)}</SelectContent></Select></div>
                </div>
                <div className="space-y-2"><Label>Price Range (NGN): {filterPriceRange[0].toLocaleString()} - {filterPriceRange[1].toLocaleString()}</Label><Slider defaultValue={[0, 300000000]} min={0} max={300000000} step={1000000} onValueChange={(value) => setFilterPriceRange(value as [number, number])} className="w-full"/></div>
                <div><Label>Accessibility Features</Label><div className="flex flex-wrap gap-4 mt-2">{accessibilityFeaturesOptions.map(feat => (<div key={feat} className="flex items-center space-x-2"><Checkbox id={`feat-${feat}`} checked={filterAccessibility.includes(feat)} onCheckedChange={(checked) => {setFilterAccessibility(prev => checked ? [...prev, feat] : prev.filter(f => f !== feat));}} /><Label htmlFor={`feat-${feat}`} className="font-normal">{feat}</Label></div>))}</div></div>
           </div>

          {filteredProperties.length > 0 ? (
             <div className="overflow-x-auto">
                <Table>
                    <TableHeader>
                    <TableRow>
                        <TableHead>ID</TableHead>
                        <TableHead>Branch</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Estate</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Price (NGN)</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                    </TableHeader>
                    <TableBody>
                    {filteredProperties.map((prop) => (
                        <TableRow key={prop.id}>
                        <TableCell className="font-mono text-xs">{prop.id}</TableCell>
                        <TableCell className="text-xs">{mockBranches.find(b => b.id === prop.branchId)?.name || 'N/A'}</TableCell>
                        <TableCell className="font-medium">{prop.name}</TableCell>
                        <TableCell>{prop.estateName || 'N/A'}</TableCell>
                        <TableCell>{prop.location}</TableCell>
                        <TableCell className="capitalize"><FontAwesomeIcon icon={prop.propertyType === 'Plot' ? faWarehouse : faHouse} className="mr-1 h-3 w-3 text-muted-foreground"/>{prop.propertyType}</TableCell>
                        <TableCell><Badge variant={getStatusBadgeVariant(prop.status)}>{prop.status}</Badge></TableCell>
                        <TableCell className="whitespace-nowrap"><FontAwesomeIcon icon={faDollarSign} className="mr-1 h-3 w-3 text-muted-foreground"/>{prop.price.toLocaleString()}</TableCell>
                        <TableCell className="text-right whitespace-nowrap">
                             <Button variant="ghost" size="icon" className="mr-1 h-8 w-8" title="Edit" onClick={() => handleOpenEditModal(prop)}><FontAwesomeIcon icon={faEdit} className="h-4 w-4" /></Button>
                            <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive/80 h-8 w-8" title="Delete" onClick={() => handleDeleteProperty(prop.id)}><FontAwesomeIcon icon={faTrashAlt} className="h-4 w-4" /></Button>
                        </TableCell>
                        </TableRow>
                    ))}
                    </TableBody>
                </Table>
            </div>
          ) : (
              <p className="text-center text-muted-foreground py-8">No properties found matching your filters.</p>
          )}
        </CardContent>
      </Card>

      {editingProperty && (
        <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
            <DialogContent className="sm:max-w-2xl">
                <DialogHeader>
                    <DialogTitle>Edit Property: {editingProperty.name}</DialogTitle>
                    <DialogDescription>Update the details for this property/plot.</DialogDescription>
                </DialogHeader>
                <EditPropertyForm
                    property={editingProperty}
                    onPropertyUpdate={handlePropertyUpdate}
                    onClose={() => {
                        setIsEditModalOpen(false);
                        setEditingProperty(null);
                    }}
                />
            </DialogContent>
        </Dialog>
      )}

      {selectedPropertyForLead && (
        <LeadCaptureModal
            isOpen={isLeadModalOpen}
            onClose={() => setIsLeadModalOpen(false)}
            propertyName={selectedPropertyForLead.name}
            propertyLocation={selectedPropertyForLead.location}
        />
      )}
    </div>
  );
}
