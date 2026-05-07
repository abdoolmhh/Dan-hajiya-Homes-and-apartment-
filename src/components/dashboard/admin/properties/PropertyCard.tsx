
'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from '@/components/ui/badge';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBed, faBath, faVectorSquare, faDollarSign, faShareAlt, faEye, faMapMarkerAlt, faRulerCombined } from '@fortawesome/free-solid-svg-icons';
import { useToast } from "@/hooks/use-toast";
import type { Property } from '@/lib/mock-data'; // Updated import

interface PropertyCardProps {
  property: Property;
  agentId?: string; // Optional: ID of the agent viewing the card, for referral links
  onOpenLeadModal: (property: Property) => void; // Callback to open lead modal
}

export default function PropertyCard({ property, agentId, onOpenLeadModal }: PropertyCardProps) {
    const { toast } = useToast();
    const defaultImage = "https://placehold.co/600x400.png"; 
    const imageUrl = property.imageUrls?.[0] || defaultImage;
    const dataAiHint = property.dataAiHint || `${property.propertyType} ${property.location}`;

    const generateReferralLink = () => {
        if (!agentId) return '#'; // Or some other fallback
        const baseUrl = typeof window !== 'undefined' ? window.location.origin : '';
        return `${baseUrl}/property/${property.id}?ref=${agentId}`;
    };

    const handleShareClick = () => {
        if (!agentId) {
            toast({ title: "Cannot Share", description: "Agent ID not available for referral link.", variant: "destructive"});
            return;
        }
        const referralLink = generateReferralLink();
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
                 return 'default'; // Green
            case 'sold': return 'destructive'; // Red
            case 'reserved': return 'secondary'; // Gold (accent)
            default: return 'outline';
        }
    };

  return (
    <Card className="overflow-hidden flex flex-col h-full border hover:shadow-primary/10 transition-shadow duration-300">
       <div className="relative h-48 w-full">
         <Image
            src={imageUrl}
            alt={`Image of ${property.name}`}
            layout="fill"
            objectFit="cover"
            data-ai-hint={dataAiHint}
            className="bg-muted"
        />
        <Badge
            variant={getStatusBadgeVariant(property.status)}
            className="absolute top-2 right-2 capitalize"
        >
            {property.status}
        </Badge>
      </div>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">{property.name} ({property.id})</CardTitle>
        <CardDescription className="capitalize flex items-center gap-1">
            <FontAwesomeIcon icon={faMapMarkerAlt} className="w-3 h-3"/>
            {property.location} - {property.propertyType}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-2 text-sm">
        <div className="flex justify-between items-center">
            <span className="flex items-center gap-1 text-primary font-semibold">
                <FontAwesomeIcon icon={faDollarSign} className="w-3 h-3"/>
                NGN {property.price.toLocaleString()}
            </span>
             <span className="flex items-center gap-1 text-muted-foreground">
                <FontAwesomeIcon icon={faRulerCombined} className="w-3 h-3"/>
                {property.size} sqft
            </span>
        </div>
         {property.propertyType !== 'Plot' && (
            <div className="flex items-center gap-4 text-muted-foreground">
                {property.bedrooms && (
                    <span className="flex items-center gap-1">
                        <FontAwesomeIcon icon={faBed} className="w-4 h-4"/> {property.bedrooms} Beds
                    </span>
                )}
                {property.toilets && (
                     <span className="flex items-center gap-1">
                        <FontAwesomeIcon icon={faBath} className="w-4 h-4"/> {property.toilets} Baths
                    </span>
                )}
            </div>
         )}
         {property.accessibilityFeatures && property.accessibilityFeatures.length > 0 && (
             <p className="text-xs text-muted-foreground">Features: {property.accessibilityFeatures.join(', ')}</p>
         )}
        <p className="text-xs text-muted-foreground pt-1 line-clamp-2">
            {property.description || "No description available."}
        </p>
      </CardContent>
      <CardFooter className="pt-3 flex flex-col sm:flex-row justify-between gap-2 border-t">
          <Button variant="default" size="sm" className="flex-grow" onClick={() => onOpenLeadModal(property)}>
             Request Tour
          </Button>
          {agentId && (
            <Button variant="outline" size="sm" className="flex-grow" onClick={handleShareClick} disabled={property.status !== 'available' && property.status !== 'for sale' && property.status !== 'for rent'}>
                <FontAwesomeIcon icon={faShareAlt} className="mr-2 h-4 w-4"/> Share Link
            </Button>
          )}
      </CardFooter>
    </Card>
  );
}

