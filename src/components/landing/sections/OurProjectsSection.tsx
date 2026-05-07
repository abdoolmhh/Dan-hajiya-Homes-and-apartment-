
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockEstates, EstateProject, estateFacilities, promoOffers } from '@/lib/mock-data';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMapMarkerAlt, faChevronRight, faCheckCircle } from '@fortawesome/free-solid-svg-icons';
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";

export default function OurProjectsSection() {
  const [selectedEstate, setSelectedEstate] = useState<EstateProject | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // This modal is now effectively a fallback if we decide to revert from dedicated pages,
  // but the primary navigation should be direct links from the CardFooter.
  const handleViewDetails = (estate: EstateProject) => {
    setSelectedEstate(estate);
    setIsModalOpen(true);
  };

  return (
    <>
      <section id="projects" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
              Explore Our Estates
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover our diverse range of premium estates across Abuja, designed for modern living.
            </p>
          </div>

          <ScrollArea className="w-full whitespace-nowrap pb-4">
            <div className="flex space-x-4">
              {mockEstates.map((estate) => (
                <div key={estate.id} className="w-[300px] sm:w-[320px] shrink-0 group">
                  <Card
                    className="overflow-hidden shadow-lg hover:shadow-primary/20 transition-shadow duration-300 flex flex-col h-full"
                  >
                    <div className="relative h-48 w-full">
                      <Image
                        src={estate.imageUrl}
                        alt={estate.name}
                        layout="fill"
                        objectFit="cover"
                        data-ai-hint={estate.dataAiHint}
                      />
                      <span className="absolute top-2 right-2 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-md shadow">
                        {estate.status}
                      </span>
                    </div>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg leading-tight">{estate.name}</CardTitle>
                      <CardDescription className="text-xs flex items-center gap-1">
                        <FontAwesomeIcon icon={faMapMarkerAlt} className="h-3 w-3 text-muted-foreground" />
                        {estate.location}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <p className="text-xs text-muted-foreground line-clamp-2">{estate.description}</p>
                    </CardContent>
                    <CardFooter>
                      {/* Direct Link for "View Details" */}
                      <Link href={`/estate/${estate.id}`} passHref>
                        <Button variant="link" className="text-xs p-0 text-primary hover:underline group">
                          View Details
                          <FontAwesomeIcon icon={faChevronRight} className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                        </Button>
                      </Link>
                    </CardFooter>
                  </Card>
                </div>
              ))}
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </div>
      </section>

      {/* Fallback Modal (can be removed if dedicated pages are fully stable and preferred) */}
      {selectedEstate && (
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent className="sm:max-w-lg max-h-[80vh] flex flex-col">
            <DialogHeader>
              <DialogTitle className="text-xl">{selectedEstate.name}</DialogTitle>
              <DialogDescription>
                {selectedEstate.location} - <span className="capitalize">{selectedEstate.status}</span>
              </DialogDescription>
            </DialogHeader>
            <ScrollArea className="flex-grow pr-2">
              <div className="relative h-56 w-full rounded-md overflow-hidden my-4">
                <Image
                  src={selectedEstate.imageUrl}
                  alt={`Image of ${selectedEstate.name}`}
                  layout="fill"
                  objectFit="cover"
                  data-ai-hint={selectedEstate.dataAiHint}
                />
              </div>
              <p className="text-sm text-muted-foreground mb-4">{selectedEstate.description}</p>
              
              <h4 className="font-semibold text-md mb-2">Key Features:</h4>
              <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground mb-4">
                {selectedEstate.keyFeatures.map((feature, index) => (
                   <li key={index} className="flex items-start">
                    <FontAwesomeIcon icon={faCheckCircle} className="h-4 w-4 text-green-500 mr-2 mt-0.5 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </ScrollArea>
            <DialogFooter className="mt-auto pt-4 border-t">
              <DialogClose asChild>
                <Button type="button" variant="outline">Close</Button>
              </DialogClose>
              <Link href="#contact" passHref>
                <Button onClick={() => setIsModalOpen(false)}>Inquire Now</Button>
              </Link>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
