
'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockEstateDevelopments } from '@/lib/mock-data';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheckCircle, faChevronRight } from '@fortawesome/free-solid-svg-icons';

export default function EstateDevelopmentSection() {
  return (
    <section id="estate-development" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
            Building Communities, Not Just Houses
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Our capabilities extend to large-scale estate development, handling everything from infrastructure to final handover.
          </p>
        </div>
        <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {mockEstateDevelopments.map((estate) => (
            <Card key={estate.id} className="overflow-hidden shadow-lg border-border hover:shadow-primary/10 transition-shadow duration-300">
              <div className="relative h-64 w-full">
                <Image
                  src={estate.imageUrl}
                  alt={estate.name}
                  layout="fill"
                  objectFit="cover"
                  data-ai-hint={estate.dataAiHint}
                  data-image-id={`estate-development-${estate.id}`}
                />
              </div>
              <CardHeader>
                <CardTitle className="text-xl text-primary">{estate.name}</CardTitle>
                <CardDescription>{estate.location}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{estate.description}</p>
                <div>
                  <h4 className="font-semibold text-sm mb-2 text-foreground">Key Features:</h4>
                  <ul className="space-y-1.5">
                    {estate.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-xs text-muted-foreground">
                        <FontAwesomeIcon icon={faCheckCircle} className="h-3 w-3 text-green-500 mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
              <CardFooter>
                 <Button asChild variant="link" className="p-0 text-primary group">
                    <Link href={`/estate/${estate.id}`}>
                        View Masterplan <FontAwesomeIcon icon={faChevronRight} className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                 </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
