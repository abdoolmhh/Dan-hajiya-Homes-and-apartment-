
'use client';

import React from 'react';
import { useParams, notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import LandingHeader from '@/components/landing/LandingHeader';
import LandingFooter from '@/components/landing/LandingFooter';
import { mockEstates, initialProperties, estateFacilities, promoOffers, Property, EstateProject } from '@/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faMapMarkerAlt,
  faBuilding,
  faWarehouse,
  faBed,
  faBath,
  faHome,
  faRulerCombined,
  faDollarSign,
  faTag,
  faShieldAlt,
  faSwimmingPool,
  faTree,
  faFilePdf,
  faChevronRight,
  faArrowLeft,
} from '@fortawesome/free-solid-svg-icons';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import LeadCaptureModal from '@/components/dashboard/shared/LeadCaptureModal';

const getPropertyIcon = (type: Property['propertyType']) => {
  switch (type) {
    case 'Plot': return faWarehouse;
    case 'Duplex': return faHome;
    case 'Bungalow': return faHome;
    case 'Villa': return faHome;
    case 'Apartment': return faHome;
    default: return faBuilding;
  }
};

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

export default function EstateDetailPage() {
  const params = useParams();
  const estateId = params.estateId as string;
  const [isLeadModalOpen, setIsLeadModalOpen] = React.useState(false);

  const estate = mockEstates.find(e => e.id === estateId);

  if (!estate) {
    notFound();
  }

  const propertiesInEstate = initialProperties.filter(
    p => p.estateName === estate.name && (p.status === 'available' || p.status === 'for sale' || p.status === 'for rent')
  );

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <LandingHeader />
      <main className="flex-1">
        {/* Hero Section for Estate */}
        <section className="relative h-[50vh] md:h-[60vh] bg-primary/5">
          <Image
            src={estate.imageUrl}
            alt={`Hero image for ${estate.name}`}
            layout="fill"
            objectFit="cover"
            priority
            data-ai-hint={estate.dataAiHint}
            data-image-id={`estate-${estate.id}-hero`}
            className="opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
          <div className="container mx-auto px-4 relative z-10 h-full flex flex-col justify-end pb-10 md:pb-16 text-center md:text-left">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-2">{estate.name}</h1>
            <p className="text-lg sm:text-xl text-muted-foreground flex items-center justify-center md:justify-start gap-2">
              <FontAwesomeIcon icon={faMapMarkerAlt} className="h-5 w-5" /> {estate.location}
              <Badge variant="secondary" className="ml-2 text-sm">{estate.status}</Badge>
            </p>
          </div>
        </section>

        {/* About the Estate */}
        <section className="py-12 md:py-16 bg-background">
          <div className="container mx-auto px-4">
            <Card className="shadow-lg border-border">
              <CardHeader>
                <CardTitle className="text-2xl md:text-3xl text-primary">About {estate.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{estate.description}</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Key Features of THIS Estate */}
        {estate.keyFeatures && estate.keyFeatures.length > 0 && (
          <section className="py-12 md:py-16 bg-secondary">
            <div className="container mx-auto px-4">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-8">Key Features of {estate.name}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {estate.keyFeatures.map((feature, index) => (
                  <Card key={index} className="p-4 bg-card hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-3">
                      <FontAwesomeIcon icon={faCheckCircle} className="h-6 w-6 text-primary" />
                      <p className="text-md font-medium text-card-foreground">{feature}</p>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* General Estate Facilities (shared) */}
        <section className="py-12 md:py-16 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-10">General Estate Facilities</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {estateFacilities.map((facility) => (
                <Card key={facility.title} className="text-center p-6 shadow-sm hover:shadow-lg transition-shadow">
                  <div className="flex justify-center mb-3">
                    <div className="p-3 bg-primary/10 rounded-full w-fit">
                      <FontAwesomeIcon icon={facility.icon} className="h-7 w-7 text-primary" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">{facility.title}</h3>
                  <p className="text-xs text-muted-foreground">{facility.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>
        
        {/* Current Promo Offers (shared) */}
        {promoOffers && promoOffers.length > 0 && (
            <section className="py-12 md:py-16 bg-primary text-primary-foreground">
                <div className="container mx-auto px-4">
                    <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">Exclusive Offers</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {promoOffers.map((offer, index) => (
                            <div key={index} className="p-4 bg-primary-foreground/10 rounded-lg text-center">
                                <FontAwesomeIcon icon={faGift} className="h-6 w-6 mx-auto mb-2 text-accent"/>
                                <p className="text-sm font-medium">{offer}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        )}


        {/* Available Properties in this Estate */}
        <section className="py-12 md:py-16 bg-secondary">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-10">Available Properties in {estate.name}</h2>
            {propertiesInEstate.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {propertiesInEstate.map((prop) => (
                  <Card key={prop.id} className="overflow-hidden shadow-lg hover:shadow-primary/20 transition-shadow duration-300 flex flex-col">
                    <div className="relative h-52 w-full">
                      <Image
                        src={prop.imageUrls?.[0] || `https://placehold.co/600x400.png`}
                        alt={prop.name}
                        layout="fill"
                        objectFit="cover"
                        data-ai-hint={prop.dataAiHint || `${prop.propertyType} ${estate.name}`}
                        data-image-id={`property-${prop.id}-main`}
                      />
                      <Badge variant={getStatusBadgeVariant(prop.status)} className="absolute top-2 right-2 capitalize">{prop.status}</Badge>
                    </div>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg leading-tight">{prop.name}</CardTitle>
                      <CardDescription className="text-xs flex items-center gap-1">
                        <FontAwesomeIcon icon={faTag} className="h-3 w-3 text-muted-foreground" />
                        ID: {prop.id}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow space-y-1 text-sm">
                      <div className="flex justify-between items-center">
                        <span className="font-semibold text-primary flex items-center gap-1">
                          <FontAwesomeIcon icon={faDollarSign} /> NGN {prop.price.toLocaleString()}
                        </span>
                        <span className="text-muted-foreground flex items-center gap-1 capitalize">
                          <FontAwesomeIcon icon={getPropertyIcon(prop.propertyType)} className="h-3.5 w-3.5" />
                          {prop.propertyType}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <FontAwesomeIcon icon={faRulerCombined} className="h-3 w-3" /> {prop.size} sqm
                        </span>
                        {prop.propertyType !== 'Plot' && prop.bedrooms && (
                          <span className="flex items-center gap-1">
                            <FontAwesomeIcon icon={faBed} className="h-3 w-3" /> {prop.bedrooms} Beds
                          </span>
                        )}
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Link href={`/property/${prop.id}`} className="w-full">
                        <Button className="w-full group">
                          View This Property
                          <FontAwesomeIcon icon={faChevronRight} className="ml-2 h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                        </Button>
                      </Link>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground text-lg py-10">No properties currently listed as available in {estate.name}. Please check back soon or contact us for upcoming listings.</p>
            )}
          </div>
        </section>

        {/* Map Placeholder */}
        <section className="py-12 md:py-16 bg-background">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">Estate Location</h2>
                <div className="aspect-video bg-muted rounded-lg shadow-md overflow-hidden max-w-3xl mx-auto border">
                    <Image 
                        src={`https://placehold.co/800x450.png?text=Map+of+${encodeURIComponent(estate.name)}`} 
                        alt={`Map showing location of ${estate.name}`}
                        width={800}
                        height={450}
                        className="w-full h-full object-cover"
                        data-ai-hint={`map ${estate.location} estate`}
                        data-image-id={`estate-${estate.id}-map`}
                    />
                </div>
            </div>
        </section>

        {/* Final Call to Action */}
        <section className="py-16 md:py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Find Your Dream Property in {estate.name}?</h2>
            <p className="text-lg mb-8 max-w-xl mx-auto text-primary-foreground/90">
              Our expert agents are here to guide you every step of the way.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <Link href="#contact">
                <Button size="lg" variant="secondary" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 w-full sm:w-auto">
                  Contact Us Today
                </Button>
              </Link>
              <Link href="/#properties">
                <Button size="lg" variant="outline" className="border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground w-full sm:w-auto">
                  Explore Other Estates
                </Button>
              </Link>
            </div>
          </div>
        </section>

      </main>
      <LandingFooter />
      {isLeadModalOpen && property && (
        <LeadCaptureModal
            isOpen={isLeadModalOpen}
            onClose={() => setIsLeadModalOpen(false)}
            propertyName={property.name}
            propertyLocation={property.location}
        />
      )}
    </div>
  );
}
