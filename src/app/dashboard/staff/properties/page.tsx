
'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link'; // Added Link
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faHouse, faWarehouse, faDollarSign, faBed, faRulerCombined, faMapMarkerAlt, faShareAlt, faEye } from '@fortawesome/free-solid-svg-icons';
import { Button } from '@/components/ui/button';
import { initialProperties, Property, PlotStatus } from '@/lib/mock-data'; 
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import LeadCaptureModal from '@/components/dashboard/shared/LeadCaptureModal';
import { useToast } from "@/hooks/use-toast";
import { Badge } from '@/components/ui/badge';
import Image from "next/image";


// Define locations, types, bedroom options for filters
const locations = ['all', ...new Set(initialProperties.map(p => p.location).filter(Boolean))] as ('all' | Property['location'])[];
const propertyTypes = ['all', ...new Set(initialProperties.map(p => p.propertyType).filter(Boolean))] as ('all' | Property['propertyType'])[];
const bedroomOptions = ['all', '2', '3', '4', '5', '6+'];
const accessibilityFeaturesOptions: Required<Property['accessibilityFeatures']> = ['Smart IoT', 'Tennis Gate', 'Power Supply'];

// Mock Agent ID
const currentAgentId = 'agent_1'; // Replace with actual logged-in agent ID

export default function AgentPropertiesPage() {
  const [properties, setProperties] = useState<Property[]>(initialProperties.filter(p => p.status === 'available' || p.status === 'for sale' || p.status === 'for rent'));
  const [searchTerm, setSearchTerm] = useState('');
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);
  const [selectedPropertyForLead, setSelectedPropertyForLead] = useState<Property | null>(null);
  const { toast } = useToast();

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

  const generateReferralLink = (propertyId: string) => {
    const baseUrl = typeof window !== 'undefined' ? window.location.origin : '';
    // Link to the new public property detail page
    return `${baseUrl}/property/${propertyId}?ref=${currentAgentId}`;
  };

  const handleShareClick = (propertyId: string) => {
    const referralLink = generateReferralLink(propertyId);
    navigator.clipboard.writeText(referralLink)
        .then(() => {
            toast({
                title: "Referral Link Copied!",
                description: "Link copied to clipboard.",
            });
        })
        .catch(err => {
            console.error("Failed to copy referral link: ", err);
            toast({
                title: "Copy Failed",
                description: "Could not copy the link. Please try again.",
                variant: "destructive",
            });
        });
  };
  
  const getStatusBadgeVariant = (status: Property['status']) => {
    switch (status) {
      case 'available':
      case 'for sale':
      case 'for rent':
        return 'default'; // Primary color
      case 'sold': return 'destructive';
      case 'reserved': return 'secondary'; 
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
          <CardTitle>Available Properties &amp; Plots</CardTitle>
          <CardDescription>Browse listings and share referral links with clients.</CardDescription>
        </CardHeader>
        <CardContent>
           {/* Filter Section */}
           <div className="mb-6 p-4 border rounded-lg space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 items-end">
                    <div>
                        <Label htmlFor="staff-search-term">Search</Label>
                        <div className="relative">
                            <FontAwesomeIcon icon={faSearch} className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input id="staff-search-term" type="search" placeholder="ID, Name, Location..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-8 w-full"/>
                        </div>
                    </div>
                    <div>
                        <Label htmlFor="staff-filter-location">Location</Label>
                        <Select value={filterLocation} onValueChange={(value) => setFilterLocation(value as any)}>
                            <SelectTrigger id="staff-filter-location"><SelectValue /></SelectTrigger>
                            <SelectContent>{locations.map(loc => <SelectItem key={loc} value={loc}>{loc === 'all' ? 'All Locations' : loc}</SelectItem>)}</SelectContent>
                        </Select>
                    </div>
                    <div>
                        <Label htmlFor="staff-filter-type">Type</Label>
                        <Select value={filterPropertyType} onValueChange={(value) => setFilterPropertyType(value as any)}>
                            <SelectTrigger id="staff-filter-type"><SelectValue /></SelectTrigger>
                            <SelectContent>{propertyTypes.map(type => <SelectItem key={type} value={type}>{type === 'all' ? 'All Types' : type}</SelectItem>)}</SelectContent>
                        </Select>
                    </div>
                    <div>
                        <Label htmlFor="staff-filter-bedrooms">Bedrooms</Label>
                        <Select value={filterBedrooms} onValueChange={setFilterBedrooms}>
                            <SelectTrigger id="staff-filter-bedrooms"><SelectValue /></SelectTrigger>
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
                                    id={`staff-feat-${feat}`}
                                    checked={filterAccessibility.includes(feat)}
                                    onCheckedChange={(checked) => {
                                        setFilterAccessibility(prev => checked ? [...prev, feat] : prev.filter(f => f !== feat));
                                    }}
                                />
                                <Label htmlFor={`staff-feat-${feat}`} className="font-normal">{feat}</Label>
                            </div>
                        ))}
                    </div>
                </div>
           </div>

            {filteredProperties.length > 0 ? (
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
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
                           <CardFooter className="pt-2 border-t grid grid-cols-1 sm:grid-cols-3 gap-2">
                             <Link href={`/property/${prop.id}`} passHref legacyBehavior>
                                <a className="sm:col-span-1 w-full">
                                    <Button size="sm" variant="outline" className="w-full">
                                        <FontAwesomeIcon icon={faEye} className="mr-2 h-4 w-4" /> Details
                                    </Button>
                                </a>
                             </Link>
                             <Button size="sm" className="w-full sm:col-span-1" onClick={() => handleOpenLeadModal(prop)}>
                                Tour
                             </Button>
                             <Button variant="secondary" size="sm" className="w-full sm:col-span-1" onClick={() => handleShareClick(prop.id)}>
                                <FontAwesomeIcon icon={faShareAlt} className="mr-2 h-4 w-4"/> Share
                             </Button>
                          </CardFooter>
                        </Card>
                    ))}
                </div>
            ) : (
                 <p className="text-center text-muted-foreground py-10">No properties match the current filters.</p>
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
    
    