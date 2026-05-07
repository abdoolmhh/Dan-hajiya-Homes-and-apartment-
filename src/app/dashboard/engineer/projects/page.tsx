
'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { projectsMockData, Project, Task, TaskStatus as ProjectTaskStatus, siteInspectionsMockData } from "@/lib/mock-data";
import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHardHat, faTasks, faEye, faEdit, faPlusCircle, faFilter, faSort } from '@fortawesome/free-solid-svg-icons';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

// Mock current engineer ID
const MOCK_ENGINEER_ID = 'eng_samuel_a';

const getTaskStatusBadgeVariant = (status: ProjectTaskStatus) => {
    switch (status) {
        case 'Completed': return 'default';
        case 'In Progress': return 'secondary';
        case 'Pending': return 'outline';
        case 'Blocked': return 'destructive';
        default: return 'outline';
    }
};

const getProjectStatusBadgeVariant = (status: Project['status']) => {
    switch (status) {
        case 'Selling': return 'default';
        case 'Development': return 'secondary';
        case 'Planning': return 'outline';
        case 'Completed': return 'outline'; // Consider a success variant
        case 'On Hold': return 'destructive';
        default: return 'outline';
    }
};

export default function EngineerProjectsPage() {
  const engineerProjects = useMemo(() => {
    return projectsMockData.filter(p => 
      p.tasks?.some(t => t.assignedTo === MOCK_ENGINEER_ID) ||
      siteInspectionsMockData.some(insp => insp.assignedStaffId === MOCK_ENGINEER_ID && insp.projectId === p.id)
    );
  }, []);

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isViewTasksModalOpen, setIsViewTasksModalOpen] = useState(false);
  const [isUpdateStatusModalOpen, setIsUpdateStatusModalOpen] = useState(false);
  const [projectStatusToUpdate, setProjectStatusToUpdate] = useState<Project['status'] | undefined>(undefined);
  const [projectNotes, setProjectNotes] = useState('');

  const openViewTasksModal = (project: Project) => {
    setSelectedProject(project);
    setIsViewTasksModalOpen(true);
  };

  const openUpdateStatusModal = (project: Project) => {
    setSelectedProject(project);
    setProjectStatusToUpdate(project.status);
    setProjectNotes(''); // Reset notes
    setIsUpdateStatusModalOpen(true);
  };

  const handleUpdateProjectStatus = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedProject && projectStatusToUpdate) {
      // Mock update
      console.log(`Updating project ${selectedProject.id} to status ${projectStatusToUpdate} with notes: ${projectNotes}`);
      // Update local state or call API in real app
      alert(`Mock: Project ${selectedProject.name} status updated to ${projectStatusToUpdate}. Notes: ${projectNotes || 'N/A'}`);
      setIsUpdateStatusModalOpen(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div>
            <CardTitle className="flex items-center gap-2"><FontAwesomeIcon icon={faHardHat}/> My Assigned Projects</CardTitle>
            <CardDescription>View details and update progress for your projects.</CardDescription>
          </div>
          {/* Add filter/sort options if needed */}
        </CardHeader>
        <CardContent>
          {engineerProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {engineerProjects.map((project) => (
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
                        {project.status && <Badge variant={getProjectStatusBadgeVariant(project.status)}>{project.status}</Badge>}
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow text-sm space-y-1">
                    <p>Total Plots: <span className="font-semibold">{project.totalPlots}</span></p>
                    {project.tasks && project.tasks.length > 0 && (
                        <div className="pt-2">
                            <p className="text-xs font-medium text-muted-foreground">Overall Task Progress:</p>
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
                    <Button variant="outline" size="sm" onClick={() => openUpdateStatusModal(project)}>
                      <FontAwesomeIcon icon={faEdit} className="mr-2 h-4 w-4"/> Update Status
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground">No projects assigned to you or matching filters.</p>
          )}
        </CardContent>
      </Card>

      {/* View Tasks Modal */}
      {selectedProject && selectedProject.tasks && (
        <Dialog open={isViewTasksModalOpen} onOpenChange={setIsViewTasksModalOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Tasks for: {selectedProject.name}</DialogTitle>
              <DialogDescription>Tasks assigned to you for this project.</DialogDescription>
            </DialogHeader>
            <div className="py-4 max-h-[60vh] overflow-y-auto">
                {selectedProject.tasks.filter(t => t.assignedTo === MOCK_ENGINEER_ID).length > 0 ? (
                    <ul className="space-y-3">
                        {selectedProject.tasks.filter(t => t.assignedTo === MOCK_ENGINEER_ID).map(task => (
                            <li key={task.id} className="p-3 border rounded-md">
                                <div className="flex justify-between items-start">
                                    <h4 className="font-semibold">{task.title}</h4>
                                    <Badge variant={getTaskStatusBadgeVariant(task.status)}>{task.status}</Badge>
                                </div>
                                {task.description && <p className="text-xs text-muted-foreground mt-1">{task.description}</p>}
                                <div className="text-xs text-muted-foreground mt-2 flex justify-between">
                                    <span>Due: {task.dueDate}</span>
                                    <span>Priority: <Badge variant={task.priority === 'High' ? 'destructive' : task.priority === 'Medium' ? 'secondary' : 'outline'} className="text-xs px-1 py-0">{task.priority}</Badge></span>
                                </div>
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
                    <p className="text-center text-muted-foreground">No tasks assigned to you for this project.</p>
                )}
            </div>
            <DialogFooter><DialogClose asChild><Button variant="outline">Close</Button></DialogClose></DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Update Project Status Modal */}
      {selectedProject && (
        <Dialog open={isUpdateStatusModalOpen} onOpenChange={setIsUpdateStatusModalOpen}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Update Status for: {selectedProject.name}</DialogTitle>
                    <DialogDescription>Current Status: {selectedProject.status}</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleUpdateProjectStatus} className="space-y-4 py-4">
                    <div>
                        <Label htmlFor="project-status-select">New Status</Label>
                        <Select value={projectStatusToUpdate} onValueChange={(value) => setProjectStatusToUpdate(value as Project['status'])}>
                            <SelectTrigger id="project-status-select">
                                <SelectValue placeholder="Select new status" />
                            </SelectTrigger>
                            <SelectContent>
                                {['Planning', 'Development', 'Selling', 'Completed', 'On Hold'].map(s => (
                                    <SelectItem key={s} value={s}>{s}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div>
                        <Label htmlFor="project-notes">Notes (Optional)</Label>
                        <Textarea id="project-notes" value={projectNotes} onChange={e => setProjectNotes(e.target.value)} placeholder="Add any relevant notes for this status update..."/>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild><Button type="button" variant="outline">Cancel</Button></DialogClose>
                        <Button type="submit">Save Status Update</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
