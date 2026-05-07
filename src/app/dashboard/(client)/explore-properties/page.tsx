
'use client';
import React, { useState, useMemo } from 'react';
import Link from 'next/link'; // Added Link
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse, faWarehouse, faDollarSign, faSearch, faBed, faRulerCombined, faMapMarkerAlt, faEye } from "@fortawesome/free-solid-svg-icons";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import LeadCaptureModal from '@/components/dashboard/shared/LeadCaptureModal';
import { initialProperties, Property, PlotStatus } from '@/lib/mock-data'; 
import { Badge } from '@/components/ui/badge';


// Define locations, types, bedroom options for filters (can be moved to a shared location)
const locations = ['all', ...new Set(initialProperties.map(p => p.location).filter(Boolean))] as ('all' | Property['location'])[];
const propertyTypes = ['all', ...new Set(initialProperties.map(p => p.propertyType).filter(Boolean))] as ('all' | Property['propertyType'])[];
const bedroomOptions = ['all', '2', '3', '4', '5', '6+'];
const accessibilityFeaturesOptions: Required<Property['accessibilityFeatures']> = ['Smart IoT', 'Tennis Gate', 'Power Supply'];


export default function ExplorePropertiesPage() {
  const [properties, setProperties] = useState<Property[]>(initialProperties.filter(p => p.status === 'available' || p.status === 'for sale' || p.status === 'for rent'));
  const [searchTerm, setSearchTerm] = useState('');
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);
  const [selectedPropertyForLead, setSelectedPropertyForLead] = useState<Property | null>(null);

  // Filters State
  const [filterLocation, setFilterLocation] = useState<'all' | Property['location']>('all');
  const [filterPropertyType, setFilterPropertyType] = useState<'all' | Property['propertyType']>('all');
  const [filterBedrooms, setFilterBedrooms] = useState<string>('all');
  const [filterPriceRange, setFilterPriceRange] = useState<[number, number]>([0, 300000000]);
  const [filterAccessibility, setFilterAccessibility] = useState<string[]>([]);

  const handleOpenLeadModal = (property: Property) => {
    setSelectedPropertyForLead(property);
    setIsLeadModalOpen(true);
  };

  const getStatusBadgeVariant = (status: Property['status']) => {
    switch (status) {
      case 'available':
      case 'for sale':
      case 'for rent':
        return 'default'; // Primary color (Green from theme)
      case 'sold': return 'destructive';
      case 'reserved': return 'secondary'; // Accent color (Gold from theme)
      default: return 'outline';
    }
  };

  const filteredProperties = useMemo(() => {
    return properties.filter(prop => {
        const matchesSearch = prop.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             prop.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             (prop.location && prop.location.toLowerCase().includes(searchTerm.toLowerCase())) ||
                             prop.propertyType.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesLocation = filterLocation === 'all' || prop.location === filterLocation;
        const matchesPropertyType = filterPropertyType === 'all' || prop.propertyType === filterPropertyType;
        const matchesBedrooms = filterBedrooms === 'all' ||
                                (filterBedrooms === '6+' && (prop.bedrooms || 0) >= 6) ||
                                (prop.bedrooms && prop.bedrooms.toString() === filterBedrooms);
        const matchesPrice = prop.price >= filterPriceRange[0] && prop.price <= filterPriceRange[1];
        const matchesAccessibility = filterAccessibility.length === 0 ||
                                    (prop.accessibilityFeatures && filterAccessibility.every(feat => prop.accessibilityFeatures!.includes(feat as any)));
        return matchesSearch && matchesLocation && matchesPropertyType && matchesBedrooms && matchesPrice && matchesAccessibility;
    });
  }, [properties, searchTerm, filterLocation, filterPropertyType, filterBedrooms, filterPriceRange, filterAccessibility]);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Explore Properties &amp; Designs</CardTitle>
          <CardDescription>Discover available properties, plots, and building designs.</CardDescription>
        </CardHeader>
        <CardContent>
            {/* Filter Section */}
           <div className="mb-6 p-4 border rounded-lg space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 items-end">
                    <div>
                        <Label htmlFor="client-search-term">Search</Label>
                        <div className="relative">
                            <FontAwesomeIcon icon={faSearch} className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input id="client-search-term" type="search" placeholder="ID, Name, Location..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-8 w-full"/>
                        </div>
                    </div>
                    <div>
                        <Label htmlFor="client-filter-location">Location</Label>
                        <Select value={filterLocation} onValueChange={(value) => setFilterLocation(value as any)}>
                            <SelectTrigger id="client-filter-location"><SelectValue /></SelectTrigger>
                            <SelectContent>{locations.map(loc => <SelectItem key={loc} value={loc}>{loc === 'all' ? 'All Locations' : loc}</SelectItem>)}</SelectContent>
                        </Select>
                    </div>
                    <div>
                        <Label htmlFor="client-filter-type">Type</Label>
                        <Select value={filterPropertyType} onValueChange={(value) => setFilterPropertyType(value as any)}>
                            <SelectTrigger id="client-filter-type"><SelectValue /></SelectTrigger>
                            <SelectContent>{propertyTypes.map(type => <SelectItem key={type} value={type}>{type === 'all' ? 'All Types' : type}</SelectItem>)}</SelectContent>
                        </Select>
                    </div>
                    <div>
                        <Label htmlFor="client-filter-bedrooms">Bedrooms</Label>
                        <Select value={filterBedrooms} onValueChange={setFilterBedrooms}>
                            <SelectTrigger id="client-filter-bedrooms"><SelectValue /></SelectTrigger>
                            <SelectContent>{bedroomOptions.map(opt => <SelectItem key={opt} value={opt}>{opt === 'all' ? 'Any Bedrooms' : `${opt} BHK`}</SelectItem>)}</SelectContent>
                        </Select>
                    </div>
                </div>
                <div className="space-y-2">
                    <Label>Price Range (NGN): {filterPriceRange[0].toLocaleString()} - {filterPriceRange[1].toLocaleString()}</Label>
                    <Slider
                        defaultValue={[0, 300000000]}
                        min={0}
                        max={300000000}
                        step={1000000}
                        onValueChange={(value) => setFilterPriceRange(value as [number, number])}
                        className="w-full"
                    />
                </div>
                <div>
                    <Label>Accessibility Features</Label>
                    <div className="flex flex-wrap gap-4 mt-2">
                        {accessibilityFeaturesOptions.map(feat => (
                            <div key={feat} className="flex items-center space-x-2">
                                <Checkbox
                                    id={`client-feat-${feat}`}
                                    checked={filterAccessibility.includes(feat)}
                                    onCheckedChange={(checked) => {
                                        setFilterAccessibility(prev => checked ? [...prev, feat] : prev.filter(f => f !== feat));
                                    }}
                                />
                                <Label htmlFor={`client-feat-${feat}`} className="font-normal">{feat}</Label>
                            </div>
                        ))}
                    </div>
                </div>
           </div>

          {filteredProperties.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProperties.map((prop) => (
                <Card key={prop.id} className="overflow-hidden flex flex-col">
                  <div className="relative h-48 w-full">
                     <Image
                       src={prop.imageUrls?.[0] || "https://placehold.co/600x400.png"}
                       alt={prop.name}
                       layout="fill"
                       objectFit="cover"
                       data-ai-hint={prop.dataAiHint || `${prop.propertyType} ${prop.location}`}
                     />
                     <Badge variant={getStatusBadgeVariant(prop.status)} className="absolute top-2 right-2 capitalize">{prop.status}</Badge>
                  </div>
                   <CardHeader className="pb-2">
                    <CardTitle className="text-lg">{prop.name}</CardTitle>
                    <CardDescription className="flex items-center gap-1 text-sm">
                        <FontAwesomeIcon icon={faMapMarkerAlt} className="w-3 h-3"/>{prop.location} - {prop.propertyType}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow space-y-1 text-sm">
                    <p className="flex items-center gap-1">
                        <FontAwesomeIcon icon={faDollarSign} className="w-3 h-3 text-primary"/> Price: <span className="font-semibold text-primary">NGN {prop.price.toLocaleString()}</span>
                    </p>
                    <p className="flex items-center gap-1">
                        <FontAwesomeIcon icon={faRulerCombined} className="w-3 h-3 text-muted-foreground"/> Size: {prop.size} sqft
                    </p>
                    {prop.bedrooms && (
                        <p className="flex items-center gap-1">
                            <FontAwesomeIcon icon={faBed} className="w-3 h-3 text-muted-foreground"/> Bedrooms: {prop.bedrooms}
                        </p>
                    )}
                    {prop.accessibilityFeatures && prop.accessibilityFeatures.length > 0 && (
                        <p className="text-xs text-muted-foreground">Features: {prop.accessibilityFeatures.join(', ')}</p>
                    )}
                  </CardContent>
                   <CardFooter className="pt-2 border-t flex flex-col sm:flex-row gap-2">
                     <Link href={`/property/${prop.id}`} passHref legacyBehavior>
                        <a className="w-full sm:flex-grow">
                            <Button size="sm" variant="outline" className="w-full">
                                <FontAwesomeIcon icon={faEye} className="mr-2 h-4 w-4" /> View Details
                            </Button>
                        </a>
                     </Link>
                     <Button size="sm" className="w-full sm:flex-grow" onClick={() => handleOpenLeadModal(prop)}>
                        Request Tour
                     </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-10">No properties or designs match your current filters.</p>
          )}
        </CardContent>
      </Card>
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

    