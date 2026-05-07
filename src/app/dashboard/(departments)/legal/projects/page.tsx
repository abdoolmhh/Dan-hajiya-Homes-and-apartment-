
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { projectsMockData, Project, Task, TaskStatus as ProjectTaskStatus } from "@/lib/mock-data";
import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTasks, faGavel } from '@fortawesome/free-solid-svg-icons';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import { Label } from '@/components/ui/label';

// Filter projects relevant to Legal (e.g., by departmentTags)
const legalRelevantProjects = projectsMockData.filter(
    p => p.departmentTags?.includes('Legal')
);

const getTaskStatusBadgeVariant = (status: ProjectTaskStatus) => {
    switch (status) {
        case 'Completed': return 'default';
        case 'In Progress': return 'secondary';
        case 'Pending': return 'outline';
        case 'Blocked': return 'destructive';
        default: return 'outline';
    }
};

export default function LegalProjectsPage() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isViewTasksModalOpen, setIsViewTasksModalOpen] = useState(false);
  
  const openViewTasksModal = (project: Project) => {
    setSelectedProject(project);
    setIsViewTasksModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div>
            <CardTitle className="flex items-center gap-2"><FontAwesomeIcon icon={faGavel}/> Legal Projects & Tasks</CardTitle>
            <CardDescription>Track legal initiatives, compliance tasks, and case-related projects.</CardDescription>
          </div>
           {/* <Button><FontAwesomeIcon icon={faPlusCircle} className="mr-2"/> Add New Legal Project</Button> */}
        </CardHeader>
        <CardContent>
          {legalRelevantProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {legalRelevantProjects.map((project) => (
                <Card key={project.id} className="flex flex-col">
                  {project.imageUrl && (
                    <div className="relative h-40 w-full">
                      <Image src={project.imageUrl} alt={project.name} layout="fill" objectFit="cover" data-ai-hint={project.dataAiHint || "project image"}/>
                    </div>
                  )}
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle className="text-lg">{project.name}</CardTitle>
                            <CardDescription>{project.location}</CardDescription>
                        </div>
                         {project.status && <Badge variant={project.status === 'Planning' ? 'default' : 'outline'}>{project.status}</Badge>}
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow text-sm space-y-1">
                     {project.description && <p className="text-xs text-muted-foreground line-clamp-2">{project.description}</p>}
                    {project.tasks && project.tasks.length > 0 && (
                        <div className="pt-2">
                            <p className="text-xs font-medium text-muted-foreground">Tasks ({project.tasks.length}):</p>
                            <Progress 
                                value={project.tasks.filter(t => t.status === 'Completed').length / project.tasks.length * 100} 
                                className="h-2 mt-1" 
                            />
                        </div>
                    )}
                  </CardContent>
                  <CardFooter className="border-t pt-3 flex gap-2 justify-end">
                    <Button variant="outline" size="sm" onClick={() => openViewTasksModal(project)}>
                      <FontAwesomeIcon icon={faTasks} className="mr-2 h-4 w-4"/> View Tasks
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground">No Legal-related projects found.</p>
          )}
        </CardContent>
      </Card>

      {/* View Tasks Modal */}
      {selectedProject && selectedProject.tasks && (
        <Dialog open={isViewTasksModalOpen} onOpenChange={setIsViewTasksModalOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Tasks for: {selectedProject.name}</DialogTitle>
              <DialogDescription>Tasks associated with this Legal project.</DialogDescription>
            </DialogHeader>
            <div className="py-4 max-h-[60vh] overflow-y-auto">
                {selectedProject.tasks.length > 0 ? (
                    <ul className="space-y-3">
                        {selectedProject.tasks.map(task => (
                            <li key={task.id} className="p-3 border rounded-md">
                                <div className="flex justify-between items-start">
                                    <h4 className="font-semibold">{task.title}</h4>
                                    <Badge variant={getTaskStatusBadgeVariant(task.status)}>{task.status}</Badge>
                                </div>
                                {task.description && <p className="text-xs text-muted-foreground mt-1">{task.description}</p>}
                                 <div className="text-xs text-muted-foreground mt-2 flex justify-between items-center">
                                    <span>Due: {task.dueDate}</span>
                                    <div>
                                        Priority: <Badge variant={task.priority === 'High' ? 'destructive' : task.priority === 'Medium' ? 'secondary' : 'outline'} className="text-xs px-1 py-0">{task.priority}</Badge>
                                    </div>
                                </div>
                                {task.assignedTo && <p className="text-xs text-muted-foreground mt-1">Assigned to: {task.assignedTo}</p>}
                                {task.progress !== undefined && (
                                    <div className="mt-2">
                                        <Label htmlFor={`task-progress-${task.id}`} className="text-xs">Progress: {task.progress}%</Label>
                                        <Progress value={task.progress} id={`task-progress-${task.id}`} className="h-1.5" />
                                    </div>
                                )}
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-center text-muted-foreground">No tasks assigned to this project yet.</p>
                )}
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Close</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
