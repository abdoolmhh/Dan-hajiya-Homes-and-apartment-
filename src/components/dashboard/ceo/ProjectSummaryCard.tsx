
'use client';

import React from 'react';
import { projectsMockData, Project } from '@/lib/mock-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ScrollArea } from '@/components/ui/scroll-area';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faThList, faExternalLinkAlt, faTasks, faChartPie } from '@fortawesome/free-solid-svg-icons'; // Material: list_alt, open_in_new, task_alt, pie_chart
import { Badge } from '@/components/ui/badge';

const getStatusBadgeVariant = (status?: Project['status']) => {
    switch (status) {
        case 'Selling': return 'default'; // Blue (primary)
        case 'Development': return 'secondary'; // Lighter blue/gray
        case 'Planning': return 'outline'; // Bordered
        case 'Completed': return 'outline'; // Similar to planning or a success green
        case 'On Hold': return 'destructive';
        default: return 'outline';
    }
};

export default function ProjectSummaryCard() {
  const displayedProjects = projectsMockData.slice(0, 4); // Show a few projects

  return (
    <div className="flex flex-col h-full rounded-lg border bg-card text-card-foreground shadow-sm">
        <div className="p-4 border-b">
            <h3 className="font-semibold text-sm flex items-center gap-2">
                <FontAwesomeIcon icon={faTasks} className="text-primary"/> {/* Using faTasks as placeholder */}
                Key Projects
            </h3>
            <p className="text-xs text-muted-foreground">Quick overview of ongoing projects.</p>
        </div>
      <ScrollArea className="flex-grow">
        <div className="p-4 space-y-3">
          {displayedProjects.map((project) => (
            <div key={project.id} className="p-3 border rounded-md bg-accent/30 hover:shadow-md transition-shadow">
              <Link href={`/dashboard/admin/projects`}> {/* Link to full projects page for admin, or a CEO specific view if created */}
                <div className="cursor-pointer">
                    <div className="flex justify-between items-start">
                        <h4 className="font-medium text-sm truncate">{project.name}</h4>
                        {project.status && <Badge variant={getStatusBadgeVariant(project.status)} className="text-xs capitalize">{project.status}</Badge>}
                    </div>
                    <p className="text-xs text-muted-foreground truncate">{project.location}</p>
                    <div className="flex justify-between text-xs mt-1">
                        <span className="flex items-center gap-1">
                            <FontAwesomeIcon icon={faChartPie} className="w-3 h-3 text-muted-foreground"/>
                            Plots: {project.availablePlots}/{project.totalPlots} Avail.
                        </span>
                        <span className="text-muted-foreground">Tasks: {project.tasks?.length || 0}</span>
                    </div>
                </div>
              </Link>
            </div>
          ))}
          {projectsMockData.length === 0 && (
             <p className="text-sm text-muted-foreground text-center py-4">No projects to display.</p>
          )}
        </div>
      </ScrollArea>
      {/* This button was in the original page layout, might not be needed if this is part of a larger card */}
      {/* {projectsMockData.length > displayedProjects.length && (
        <div className="p-4 border-t">
            <Link href="/dashboard/ceo/projects" passHref>
                <Button variant="outline" size="sm" className="w-full">
                    View All Projects <FontAwesomeIcon icon={faExternalLinkAlt} className="ml-2 h-3 w-3"/>
                </Button>
            </Link>
        </div>
        )} */}
    </div>
  );
}
