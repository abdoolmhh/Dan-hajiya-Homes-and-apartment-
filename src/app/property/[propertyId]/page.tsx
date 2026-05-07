
'use client';

import React from 'react';
import { useParams, notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import LandingHeader from '@/components/landing/LandingHeader';
import LandingFooter from '@/components/landing/LandingFooter';
import { initialProperties, Property } from '@/lib/mock-data';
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

export default function PropertyDetailPage() {
  const params = useParams();
  const propertyId = params.propertyId as string;
  const [isLeadModalOpen, setIsLeadModalOpen] = React.useState(false);

  const property = initialProperties.find(p => p.id === propertyId);

  if (!property) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <LandingHeader />
      <main className="flex-1 py-8 md:py-12">
        <div className="container mx-auto px-4">
          <div className="mb-6">
            <Link href="/#properties" passHref legacyBehavior>
              <a className="inline-flex items-center text-sm text-primary hover:underline">
                <FontAwesomeIcon icon={faArrowLeft} className="mr-2 h-3 w-3" />
                Back to Properties
              </a>
            </Link>
          </div>

          {/* Property Header */}
          <div className="mb-8 text-center md:text-left">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-2">{property.name}</h1>
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-2 sm:gap-4 text-muted-foreground">
              <span className="flex items-center gap-1">
                <FontAwesomeIcon icon={faMapMarkerAlt} className="h-4 w-4" /> {property.location}{property.estateName ? `, ${property.estateName}` : ''}
              </span>
              <Badge variant={getStatusBadgeVariant(property.status)} className="capitalize">
                {property.status}
              </Badge>
            </div>
          </div>

          {/* Image Gallery */}
          {property.imageUrls && property.imageUrls.length > 0 && (
            <section className="mb-8 md:mb-12">
              {property.imageUrls.length === 1 ? (
                 <div className="relative h-[300px] md:h-[450px] w-full rounded-lg overflow-hidden shadow-lg">
                    <Image
                      src={property.imageUrls[0]}
                      alt={`Main image for ${property.name}`}
                      layout="fill"
                      objectFit="cover"
                      priority
                      data-ai-hint={property.dataAiHint || `${property.propertyType} exterior`}
                      data-image-id={`property-${property.id}-main`}
                    />
                 </div>
              ) : (
                <ScrollArea className="w-full whitespace-nowrap rounded-md border">
                  <div className="flex space-x-4 p-4">
                    {property.imageUrls.map((imgSrc, index) => (
                      <div key={index} className="shrink-0 w-[300px] h-[200px] sm:w-[400px] sm:h-[250px] relative rounded-md overflow-hidden shadow-md">
                        <Image
                          src={imgSrc}
                          alt={`${property.name} gallery image ${index + 1}`}
                          layout="fill"
                          objectFit="cover"
                           data-ai-hint={property.dataAiHint || `${property.propertyType} view ${index+1}`}
                           data-image-id={`property-${property.id}-gallery-${index + 1}`}
                        />
                      </div>
                    ))}
                  </div>
                  <ScrollBar orientation="horizontal" />
                </ScrollArea>
              )}
            </section>
          )}

          {/* Property Details Card */}
          <Card className="shadow-xl border-border mb-8 md:mb-12">
            <CardHeader>
              <CardTitle className="text-xl md:text-2xl text-primary">Property Overview</CardTitle>
              <CardDescription>ID: {property.id}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {property.description && <p className="text-muted-foreground leading-relaxed">{property.description}</p>}
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center gap-2 p-3 bg-muted/50 rounded-md">
                  <FontAwesomeIcon icon={getPropertyIcon(property.propertyType)} className="h-5 w-5 text-primary" />
                  <div><strong>Type:</strong> <span className="capitalize">{property.propertyType}</span></div>
                </div>
                <div className="flex items-center gap-2 p-3 bg-muted/50 rounded-md">
                  <FontAwesomeIcon icon={faDollarSign} className="h-5 w-5 text-primary" />
                  <div><strong>Price:</strong> NGN {property.price.toLocaleString()}</div>
                </div>
                <div className="flex items-center gap-2 p-3 bg-muted/50 rounded-md">
                  <FontAwesomeIcon icon={faRulerCombined} className="h-5 w-5 text-primary" />
                  <div><strong>Size:</strong> {property.size} sqm</div>
                </div>
                {property.bedrooms && (
                  <div className="flex items-center gap-2 p-3 bg-muted/50 rounded-md">
                    <FontAwesomeIcon icon={faBed} className="h-5 w-5 text-primary" />
                    <div><strong>Bedrooms:</strong> {property.bedrooms}</div>
                  </div>
                )}
                {property.toilets && (
                  <div className="flex items-center gap-2 p-3 bg-muted/50 rounded-md">
                    <FontAwesomeIcon icon={faBath} className="h-5 w-5 text-primary" />
                    <div><strong>Toilets:</strong> {property.toilets}</div>
                  </div>
                )}
                {property.floors && (
                  <div className="flex items-center gap-2 p-3 bg-muted/50 rounded-md">
                    <FontAwesomeIcon icon={faBuilding} className="h-5 w-5 text-primary" />
                    <div><strong>Floors:</strong> {property.floors}</div>
                  </div>
                )}
              </div>

              {((property.accessibilityFeatures && property.accessibilityFeatures.length > 0) || property.pool || property.parkAccess) && (
                <div>
                  <h4 className="font-semibold text-md text-foreground mb-2 flex items-center gap-2">
                    <FontAwesomeIcon icon={faShieldAlt} className="h-5 w-5 text-primary" />
                    Features & Amenities
                  </h4>
                  <ul className="list-disc list-inside pl-2 space-y-1 text-sm text-muted-foreground">
                    {property.pool && <li><FontAwesomeIcon icon={faSwimmingPool} className="mr-1.5"/> Private Pool Access</li>}
                    {property.parkAccess && <li><FontAwesomeIcon icon={faTree} className="mr-1.5"/> Park Access</li>}
                    {property.accessibilityFeatures?.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </div>
              )}
              
              {property.documents && property.documents.length > 0 && (
                <div>
                  <h4 className="font-semibold text-md text-foreground mb-2 flex items-center gap-2">
                    <FontAwesomeIcon icon={faFilePdf} className="h-5 w-5 text-primary" />
                    Available Documents
                  </h4>
                  <ul className="space-y-1">
                    {property.documents.map((doc, index) => (
                       <li key={index} className="text-sm">
                        <a href={doc.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-primary hover:underline">
                           <FontAwesomeIcon icon={faFilePdf} className="w-3 h-3" /> {doc.type} {doc.status ? `(${doc.status})` : ''}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </CardContent>
            <CardFooter>
               <Button size="lg" className="w-full sm:w-auto" onClick={() => setIsLeadModalOpen(true)}>
                Inquire About This Property
              </Button>
            </CardFooter>
          </Card>

          {/* Call to Action */}
          <section className="text-center py-8 md:py-12 bg-secondary rounded-lg mt-8">
            <h3 className="text-xl sm:text-2xl font-semibold text-foreground mb-3">Interested in Making This Yours?</h3>
            <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
              Our agents are ready to assist you with viewings, payment plans, and any questions you might have.
            </p>
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90" onClick={() => setIsLeadModalOpen(true)}>
              Request a Tour or More Info
            </Button>
          </section>
        </div>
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
