
'use client';

import React from 'react';
import { useParams, notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import LandingHeader from '@/components/landing/LandingHeader';
import LandingFooter from '@/components/landing/LandingFooter';
import { constructionProjectsPortfolio, ConstructionProject } from '@/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMapMarkerAlt, faCalendarAlt, faTools, faUserTie, faChevronLeft } from '@fortawesome/free-solid-svg-icons';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

export default function ConstructionProjectDetailPage() {
  const params = useParams();
  const projectId = params.projectId as string;

  const project = constructionProjectsPortfolio.find(p => p.id === projectId);

  if (!project) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <LandingHeader />
      <main className="flex-1 py-8 md:py-12">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <div className="mb-6">
            <Link href="/construction#construction-portfolio" passHref legacyBehavior>
              <a className="inline-flex items-center text-sm text-primary hover:underline">
                <FontAwesomeIcon icon={faChevronLeft} className="mr-2 h-3 w-3" />
                Back to Construction Portfolio
              </a>
            </Link>
          </div>

          {/* Project Header */}
          <div className="mb-8 text-center md:text-left">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-2">{project.name}</h1>
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-2 sm:gap-4 text-muted-foreground">
              <span className="flex items-center gap-1">
                <FontAwesomeIcon icon={faMapMarkerAlt} className="h-4 w-4" /> {project.location}
              </span>
              <Badge variant={project.status === 'Completed' ? 'default' : 'secondary'} className="capitalize">
                {project.status}
              </Badge>
            </div>
          </div>

          {/* Main Image */}
          <div className="relative h-[300px] md:h-[450px] w-full rounded-lg overflow-hidden shadow-lg mb-8 md:mb-12">
            <Image
              src={project.imageUrl}
              alt={`Main image for ${project.name}`}
              layout="fill"
              objectFit="cover"
              priority
              data-ai-hint={project.dataAiHint}
              data-image-id={`construction-project-${project.id}-main`}
            />
          </div>

          {/* Project Details Card */}
          <Card className="shadow-xl border-border mb-8 md:mb-12">
            <CardHeader>
              <CardTitle className="text-xl md:text-2xl text-primary">Project Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">{project.detailedDescription}</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                {project.clientName && (
                  <div className="flex items-center gap-2">
                    <FontAwesomeIcon icon={faUserTie} className="h-4 w-4 text-muted-foreground" />
                    <strong>Client:</strong> {project.clientName}
                  </div>
                )}
                {project.startDate && (
                  <div className="flex items-center gap-2">
                    <FontAwesomeIcon icon={faCalendarAlt} className="h-4 w-4 text-muted-foreground" />
                    <strong>Start Date:</strong> {project.startDate}
                  </div>
                )}
                {project.completionDate && (
                  <div className="flex items-center gap-2">
                    <FontAwesomeIcon icon={faCalendarAlt} className="h-4 w-4 text-muted-foreground" />
                    <strong>Completion Date:</strong> {project.completionDate}
                  </div>
                )}
              </div>

              <div>
                <h4 className="font-semibold text-md text-foreground mb-1 flex items-center gap-2">
                  <FontAwesomeIcon icon={faTools} className="h-4 w-4 text-primary" />
                  Services Provided:
                </h4>
                <ul className="list-disc list-inside pl-2 space-y-0.5 text-sm text-muted-foreground">
                  {project.servicesProvided.map((service, index) => (
                    <li key={index}>{service}</li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Image Gallery */}
          {project.galleryImages && project.galleryImages.length > 0 && (
            <section className="mb-8 md:mb-12">
              <h3 className="text-2xl font-semibold text-foreground mb-4 text-center md:text-left">Project Gallery</h3>
              <ScrollArea className="w-full whitespace-nowrap rounded-md border">
                <div className="flex space-x-4 p-4">
                  {project.galleryImages.map((imgSrc, index) => (
                    <div key={index} className="shrink-0 w-[200px] h-[150px] sm:w-[250px] sm:h-[180px] relative rounded-md overflow-hidden shadow-md">
                      <Image
                        src={imgSrc}
                        alt={`${project.name} gallery image ${index + 1}`}
                        layout="fill"
                        objectFit="cover"
                        data-ai-hint={`construction site ${project.name} gallery`}
                        data-image-id={`construction-project-${project.id}-gallery-${index + 1}`}
                      />
                    </div>
                  ))}
                </div>
                <ScrollBar orientation="horizontal" />
              </ScrollArea>
            </section>
          )}

          {/* Call to Action */}
          <section className="text-center py-8 md:py-12 bg-secondary rounded-lg">
            <h3 className="text-xl sm:text-2xl font-semibold text-foreground mb-3">Interested in a Similar Project?</h3>
            <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
              Let Dan Mama Construction bring your vision to reality with our expertise and commitment to quality.
            </p>
            <Link href="/construction#quote-request-form" passHref legacyBehavior>
              <a>
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                  Request a Quote for Your Project
                </Button>
              </a>
            </Link>
          </section>

        </div>
      </main>
      <LandingFooter />
    </div>
  );
}
