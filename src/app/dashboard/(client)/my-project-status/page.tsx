
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link'; // Added missing import
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faHardHat,
  faCalendarAlt,
  faCheckCircle,
  faHourglassHalf,
  faExclamationTriangle,
  faUserTie,
  faPhone,
  faEnvelope,
  faFileAlt,
  faCamera,
  faLightbulb, // For amenities/features
  faPlusCircle, // For custom features
  faClipboardList, // For recent updates
  faFilePdf, // For PDF document icon
} from '@fortawesome/free-solid-svg-icons';
import Image from 'next/image';
import { mockClientProjectProgressData, ClientProjectProgress, ConstructionStage } from '@/lib/mock-data';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';

// Mock current client ID - replace with actual logged-in client identification
const MOCK_CLIENT_ID = 'c1'; 

const getStatusColor = (status: ConstructionStage['status']): string => {
  switch (status) {
    case 'Completed':
      return 'bg-green-500 text-green-50';
    case 'In Progress':
      return 'bg-blue-500 text-blue-50';
    case 'Pending':
      return 'bg-gray-400 text-gray-50';
    case 'Delayed':
      return 'bg-red-500 text-red-50';
    default:
      return 'bg-muted text-muted-foreground';
  }
};

const getStatusIcon = (status: ConstructionStage['status']): IconDefinition => {
  switch (status) {
    case 'Completed':
      return faCheckCircle;
    case 'In Progress':
      return faHourglassHalf;
    case 'Pending':
      return faCalendarAlt;
    case 'Delayed':
      return faExclamationTriangle;
    default:
      return faCalendarAlt;
  }
};

export default function MyProjectStatusPage() {
  const [projectData, setProjectData] = useState<ClientProjectProgress | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching project data for the current client
    const data = mockClientProjectProgressData.find(p => p.clientId === MOCK_CLIENT_ID);
    setProjectData(data || null);
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return <div className="flex justify-center items-center h-64"><p>Loading project status...</p></div>;
  }

  if (!projectData) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>My Project Status</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">No active building project found for your account.</p>
          <p className="mt-2 text-sm">If you have recently purchased a plot and initiated a build, please allow some time for the project to appear here, or contact your agent.</p>
           <Link href="/dashboard/explore-properties" passHref>
                <Button variant="link" className="mt-4">Explore Properties</Button>
            </Link>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FontAwesomeIcon icon={faHardHat} className="text-primary h-6 w-6" />
            My Project Status: {projectData.propertyName}
          </CardTitle>
          <CardDescription>
            Track the construction progress of your property, view documents, and see updates.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Overall Progress */}
          <Card className="bg-muted/30">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Overall Progress</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between items-baseline">
                <p className="text-sm font-medium text-muted-foreground">Status: {projectData.currentOverallStatus}</p>
                <p className="text-2xl font-bold text-primary">{projectData.progressPercentage}%</p>
              </div>
              <Progress value={projectData.progressPercentage} className="h-3" />
              <p className="text-xs text-muted-foreground">
                Estimated Completion: {projectData.estimatedCompletionDate}
              </p>
            </CardContent>
          </Card>

          {/* Construction Stages */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Construction Stages</CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {projectData.stages.map((stage, index) => (
                  <AccordionItem value={`stage-${index}`} key={stage.id}>
                    <AccordionTrigger className="text-sm font-medium hover:no-underline">
                        <div className="flex items-center gap-2">
                            <FontAwesomeIcon icon={stage.icon || faHardHat} className="text-primary h-4 w-4" />
                            <span>{stage.name}</span>
                            <Badge className={`${getStatusColor(stage.status)} text-xs px-1.5 py-0.5`}>{stage.status}</Badge>
                        </div>
                    </AccordionTrigger>
                    <AccordionContent className="space-y-2 text-xs pl-8">
                      {stage.startDate && <p>Start Date: {stage.startDate}</p>}
                      {stage.status === 'Completed' && stage.actualEndDate && <p>Completed On: {stage.actualEndDate}</p>}
                      {(stage.status === 'In Progress' || stage.status === 'Pending' || stage.status === 'Delayed') && stage.expectedEndDate && <p>Expected End: {stage.expectedEndDate}</p>}
                      {stage.notes && stage.notes.length > 0 && (
                        <div>
                          <h4 className="font-semibold mt-1">Notes:</h4>
                          <ul className="list-disc list-inside text-muted-foreground">
                            {stage.notes.map((note, i) => <li key={i}>{note}</li>)}
                          </ul>
                        </div>
                      )}
                      {stage.photos && stage.photos.length > 0 && (
                        <div className="mt-2">
                          <h4 className="font-semibold mb-1">Photos:</h4>
                          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                            {stage.photos.map((photoUrl, i) => (
                              <a key={i} href={photoUrl} target="_blank" rel="noopener noreferrer" className="block relative aspect-square rounded overflow-hidden border hover:opacity-80 transition-opacity">
                                <Image src={photoUrl} alt={`Stage ${stage.name} photo ${i + 1}`} layout="fill" objectFit="cover" data-ai-hint="construction site photo"/>
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
                       {(!stage.notes || stage.notes.length === 0) && (!stage.photos || stage.photos.length === 0) && stage.status !== 'Pending' && (
                           <p className="italic text-muted-foreground">No specific details or photos for this stage yet.</p>
                       )}
                       {stage.status === 'Pending' && (
                            <p className="italic text-muted-foreground">This stage has not started yet.</p>
                       )}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>

          {/* Amenities & Features */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <FontAwesomeIcon icon={faLightbulb} className="text-primary"/> Proposed Amenities
                </CardTitle>
              </CardHeader>
              <CardContent>
                {projectData.proposedAmenities.length > 0 ? (
                  <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                    {projectData.proposedAmenities.map((amenity, i) => <li key={i}>{amenity}</li>)}
                  </ul>
                ) : <p className="text-xs text-muted-foreground italic">No specific amenities listed.</p>}
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <FontAwesomeIcon icon={faPlusCircle} className="text-primary"/> Custom Features
                </CardTitle>
              </CardHeader>
              <CardContent>
                 {projectData.customFeatures.length > 0 ? (
                  <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                    {projectData.customFeatures.map((feature, i) => <li key={i}>{feature}</li>)}
                  </ul>
                ) : <p className="text-xs text-muted-foreground italic">No custom features added.</p>}
              </CardContent>
            </Card>
          </div>

          {/* Project Manager & Documents */}
          <div className="grid md:grid-cols-2 gap-6">
            {projectData.assignedProjectManager && (
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center gap-2">
                    <FontAwesomeIcon icon={faUserTie} className="text-primary" /> Assigned Project Manager
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-1 text-sm">
                    <div className="flex items-center gap-3">
                        {projectData.assignedProjectManager.avatar && 
                            <Avatar className="h-10 w-10">
                                <AvatarImage src={projectData.assignedProjectManager.avatar} alt={projectData.assignedProjectManager.name} data-ai-hint="project manager avatar" />
                                <AvatarFallback>{projectData.assignedProjectManager.name.split(' ').map(n=>n[0]).join('')}</AvatarFallback>
                            </Avatar>
                        }
                        <p className="font-semibold">{projectData.assignedProjectManager.name}</p>
                    </div>
                  <p className="flex items-center gap-2 text-muted-foreground"><FontAwesomeIcon icon={faPhone} className="w-3 h-3"/> {projectData.assignedProjectManager.phone}</p>
                  <p className="flex items-center gap-2 text-muted-foreground"><FontAwesomeIcon icon={faEnvelope} className="w-3 h-3"/> {projectData.assignedProjectManager.email}</p>
                   <Button size="sm" variant="outline" className="mt-2 text-xs">Contact Manager (Mock)</Button>
                </CardContent>
              </Card>
            )}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <FontAwesomeIcon icon={faFileAlt} className="text-primary" /> Key Documents
                </CardTitle>
              </CardHeader>
              <CardContent>
                {projectData.keyDocuments && projectData.keyDocuments.length > 0 ? (
                  <ul className="space-y-1">
                    {projectData.keyDocuments.map((doc, i) => (
                      <li key={i} className="text-sm">
                        <a href={doc.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-primary hover:underline">
                           <FontAwesomeIcon icon={doc.icon || faFilePdf} className="w-3 h-3" /> {doc.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : <p className="text-xs text-muted-foreground italic">No key documents available yet.</p>}
              </CardContent>
            </Card>
          </div>
          
           {/* Recent Updates */}
           {projectData.recentUpdates && projectData.recentUpdates.length > 0 && (
            <Card>
                <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                        <FontAwesomeIcon icon={faClipboardList} className="text-primary" /> Recent Updates
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-2">
                        {projectData.recentUpdates.slice(0, 5).map((update, index) => ( // Show latest 5
                            <li key={index} className="text-sm border-l-2 pl-3 py-1 border-border">
                                <p className="font-medium text-muted-foreground text-xs">{update.date}</p>
                                <p>{update.update}</p>
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
           )}

        </CardContent>
      </Card>
    </div>
  );
}
