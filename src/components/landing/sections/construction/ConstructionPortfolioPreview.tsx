
'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { constructionProjectsPortfolio } from '@/lib/mock-data';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMapMarkerAlt, faChevronRight, faHammer } from '@fortawesome/free-solid-svg-icons';
import { Badge } from '@/components/ui/badge';
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

export default function ConstructionPortfolioPreview() {
  const displayedProjects = constructionProjectsPortfolio.slice(0, 6); // Show up to 6 projects

  return (
    <section id="construction-portfolio" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
            Our Recent Projects
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            A glimpse into the quality and diversity of our construction work.
          </p>
        </div>

        {displayedProjects.length > 0 ? (
          <ScrollArea className="w-full whitespace-nowrap pb-4">
            <div className="flex space-x-4">
              {displayedProjects.map((project) => (
                <div key={project.id} className="w-[300px] sm:w-[320px] shrink-0 group">
                  <Card className="overflow-hidden shadow-lg hover:shadow-primary/20 transition-shadow duration-300 flex flex-col h-full bg-card">
                    <div className="relative h-48 w-full">
                      <Image
                        src={project.imageUrl}
                        alt={project.name}
                        layout="fill"
                        objectFit="cover"
                        data-ai-hint={project.dataAiHint}
                        data-image-id={`construction-portfolio-${project.id}`}
                      />
                      <Badge 
                        variant={project.status === 'Completed' ? 'default' : 'secondary'} 
                        className="absolute top-2 right-2 capitalize bg-opacity-80 backdrop-blur-sm"
                      >
                        {project.status}
                      </Badge>
                    </div>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg leading-tight text-card-foreground">{project.name}</CardTitle>
                      <CardDescription className="text-xs flex items-center gap-1">
                        <FontAwesomeIcon icon={faMapMarkerAlt} className="h-3 w-3 text-muted-foreground" />
                        {project.location}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow">
                       <p className="text-xs text-muted-foreground line-clamp-2">{project.detailedDescription.substring(0, 100)}...</p>
                    </CardContent>
                    <CardFooter>
                      <Button asChild variant="link" className="text-xs p-0 text-primary group-hover:underline w-full justify-start">
                        <Link href={`/construction/project/${project.id}`}>
                          View Project Details <FontAwesomeIcon icon={faChevronRight} className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                        </Link>
                      </Button>
                    </CardFooter>
                  </Card>
                </div>
              ))}
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        ) : (
          <p className="text-center text-muted-foreground">No projects to display currently.</p>
        )}

        {constructionProjectsPortfolio.length > displayedProjects.length && (
          <div className="text-center mt-12">
             {/* If a full portfolio page exists, link it here */}
             <Link href="/construction#construction-portfolio" passHref>
                <Button variant="outline" size="lg">
                    View All Projects
                </Button>
             </Link>
          </div>
        )}
      </div>
    </section>
  );
}
