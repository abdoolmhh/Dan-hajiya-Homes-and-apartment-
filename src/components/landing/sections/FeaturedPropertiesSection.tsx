
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { initialProperties } from '@/lib/mock-data';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMapMarkerAlt, faBed, faWarehouse, faHome, faRulerCombined, faChevronRight, faFilter, faTags, faDollarSign, faEye } from '@fortawesome/free-solid-svg-icons';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import type { Property, PlotStatus } from '@/lib/mock-data';

const propertyTypes: Property['propertyType'][] = ['Plot', 'Apartment', 'Duplex', 'Bungalow', 'Villa'];
const locations: Property['location'][] = ['Katampe Extension', 'Orozo', 'Idu', 'Kuje', 'Guzape 2', 'Dan mama City', 'Katampe Hilltop'];
const availabilityOptions: PlotStatus[] = ['available', 'for sale', 'for rent', 'reserved', 'sold'];
const plotSizeTags = ["300sqm", "450sqm", "500sqm", "600sqm+"];
const quickFilterChips = ["Luxury Villas", "Affordable Plots", "Smart Homes", "Katampe", "Ready to Build"];


export default function FeaturedPropertiesSection() {
  const [filteredProperties, setFilteredProperties] = useState<Property[]>(initialProperties.filter(p => p.status === 'available' || p.status === 'for sale').slice(0, 6));
  const [budgetRange, setBudgetRange] = useState<[number, number]>([5000000, 200000000]);
  const [selectedPlotSizes, setSelectedPlotSizes] = useState<string[]>([]);

  // Mock filter function - in a real app, this would update filteredProperties
  const handleFilter = () => {
    console.log("Filtering properties (mock)...");
    // Implement actual filtering logic here based on selected filters
    // For now, it just logs and keeps the initial slice
  };

  const togglePlotSize = (size: string) => {
    setSelectedPlotSizes(prev =>
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
    // handleFilter(); // Trigger filter on change
  };

  const getPropertyIcon = (type: Property['propertyType']) => {
    switch (type) {
      case 'Plot': return faWarehouse;
      case 'Duplex':
      case 'Bungalow':
      case 'Villa':
      case 'Apartment':
      default: return faHome;
    }
  };

  return (
    <section id="properties" className="py-16 md:py-24 bg-gray-50 dark:bg-gray-900/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
            Find Your Perfect Property
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Browse our extensive listings or use our advanced filters to find exactly what you're looking for.
          </p>
        </div>

        {/* Advanced Filter Section */}
        <Card className="mb-12 p-4 md:p-6 shadow-md border border-border">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 items-end">
            <div>
              <Label htmlFor="prop-type-filter-landing">Property Type</Label>
              <Select onValueChange={handleFilter} defaultValue="All">
                <SelectTrigger id="prop-type-filter-landing"><SelectValue placeholder="All Types" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Types</SelectItem>
                  {propertyTypes.map(type => <SelectItem key={type} value={type}>{type}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="prop-location-filter-landing">Location</Label>
              <Select onValueChange={handleFilter} defaultValue="All">
                <SelectTrigger id="prop-location-filter-landing"><SelectValue placeholder="All Locations" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Locations</SelectItem>
                  {locations.map(loc => <SelectItem key={loc} value={loc}>{loc}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="prop-availability-filter-landing">Availability</Label>
              <Select onValueChange={handleFilter} defaultValue="All">
                <SelectTrigger id="prop-availability-filter-landing"><SelectValue placeholder="Any Status" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">Any Status</SelectItem>
                  {availabilityOptions.map(status => <SelectItem key={status} value={status} className="capitalize">{status}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="mt-4 md:mt-6">
            <Label htmlFor="budget-range-slider-landing">Budget Range (₦): {budgetRange[0].toLocaleString()} - {budgetRange[1].toLocaleString()}</Label>
            <Slider
              id="budget-range-slider-landing"
              min={1000000}
              max={500000000}
              step={1000000}
              defaultValue={[budgetRange[0], budgetRange[1]]}
              onValueChange={(value) => setBudgetRange(value as [number, number])}
              onValueCommit={handleFilter}
              className="mt-2"
            />
          </div>
          <div className="mt-4 md:mt-6">
            <Label>Plot Size</Label>
            <div className="flex flex-wrap gap-2 mt-2">
              {plotSizeTags.map(size => (
                <Button
                  key={size}
                  variant={selectedPlotSizes.includes(size) ? "default" : "outline"}
                  size="sm"
                  onClick={() => togglePlotSize(size)}
                  className="text-xs"
                >
                  {size}
                </Button>
              ))}
            </div>
          </div>
           <div className="mt-6 text-center">
            <Button onClick={handleFilter} size="lg">
                <FontAwesomeIcon icon={faFilter} className="mr-2"/> Apply Filters
            </Button>
           </div>
        </Card>
        
        {/* Quick Filter Chips */}
        <div className="mb-8 flex flex-wrap gap-2 justify-center">
            {quickFilterChips.map(chip => (
                <Badge key={chip} variant="secondary" className="text-xs px-3 py-1 cursor-pointer hover:bg-primary/20">{chip}</Badge>
            ))}
        </div>


        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredProperties.map((prop) => (
              <Card key={prop.id} className="overflow-hidden shadow-lg hover:shadow-primary/20 transition-shadow duration-300 flex flex-col">
                <div className="relative h-56 w-full">
                  <Image
                    src={prop.imageUrls?.[0] || `https://placehold.co/600x400.png`}
                    alt={prop.name}
                    layout="fill"
                    objectFit="cover"
                    data-ai-hint={prop.dataAiHint || `${prop.propertyType} ${prop.location}`}
                  />
                  <Badge className="absolute top-3 right-3 bg-primary text-primary-foreground capitalize">{prop.status}</Badge>
                </div>
                <CardHeader className="pb-3">
                  <CardTitle className="text-xl leading-tight">{prop.name}</CardTitle>
                  <CardDescription className="text-sm flex items-center gap-1">
                    <FontAwesomeIcon icon={faMapMarkerAlt} className="h-3.5 w-3.5 text-muted-foreground" />
                    {prop.estateName || prop.location}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-grow space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-semibold text-primary flex items-center gap-1">
                      <FontAwesomeIcon icon={faDollarSign} /> NGN {prop.price.toLocaleString()}
                    </span>
                    <span className="text-muted-foreground flex items-center gap-1 capitalize">
                      <FontAwesomeIcon icon={getPropertyIcon(prop.propertyType)} className="h-4 w-4" />
                      {prop.propertyType}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <FontAwesomeIcon icon={faRulerCombined} className="h-3.5 w-3.5" /> {prop.size} sqm
                    </span>
                    {prop.propertyType !== 'Plot' && prop.bedrooms && (
                      <span className="flex items-center gap-1">
                        <FontAwesomeIcon icon={faBed} className="h-3.5 w-3.5" /> {prop.bedrooms} Beds
                      </span>
                    )}
                  </div>
                  {prop.description && <p className="text-xs text-muted-foreground line-clamp-2">{prop.description}</p>}
                </CardContent>
                <CardFooter>
                  <Link href={`/property/${prop.id}`} passHref className="w-full">
                    <Button className="w-full group">
                       <FontAwesomeIcon icon={faEye} className="mr-2 h-4 w-4" /> View Property
                      <FontAwesomeIcon icon={faChevronRight} className="ml-auto h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground">No properties available matching your criteria. Please check back soon or adjust your filters!</p>
        )}

        {filteredProperties.length > 0 && (
          <div className="text-center mt-12">
            <Link href="/dashboard/explore-properties">
              <Button variant="outline" size="lg">
                See All Available Listings (Client Portal)
              </Button>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}


    