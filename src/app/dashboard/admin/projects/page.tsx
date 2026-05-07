
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { projectsMockData, Project, Task, TaskStatus as ProjectTaskStatus } from "@/lib/mock-data"; // Renamed TaskStatus to avoid conflict
import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlusCircle, faEdit, faTrashAlt, faTasks, faEye, faFilter, faSort } from '@fortawesome/free-solid-svg-icons';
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


// Helper function to get badge variant for task status
const getTaskStatusBadgeVariant = (status: ProjectTaskStatus) => {
    switch (status) {
        case 'Completed': return 'default';
        case 'In Progress': return 'secondary';
        case 'Pending': return 'outline';
        case 'Blocked': return 'destructive';
        default: return 'outline';
    }
};

// Helper function to get badge variant for project status
const getProjectStatusBadgeVariant = (status: Project['status']) => {
    switch (status) {
        case 'Selling': return 'default';
        case 'Development': return 'secondary';
        case 'Planning': return 'outline';
        case 'Completed': return 'outline';
        case 'On Hold': return 'destructive';
        default: return 'outline';
    }
};


export default function AdminProjectsPage() {
  const [currentProjects, setCurrentProjects] = useState<Project[]>(projectsMockData);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isViewTasksModalOpen, setIsViewTasksModalOpen] = useState(false);
  const [isAddProjectModalOpen, setIsAddProjectModalOpen] = useState(false);
  
  // TODO: Add state and handlers for Add/Edit Project Modals
  // For Add Project Modal (simplified example)
  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectLocation, setNewProjectLocation] = useState('');
  const [newProjectTotalPlots, setNewProjectTotalPlots] = useState('');


  const openViewTasksModal = (project: Project) => {
    setSelectedProject(project);
    setIsViewTasksModalOpen(true);
  };
  
  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    // Basic validation
    if (!newProjectName || !newProjectLocation || !newProjectTotalPlots) {
        alert("Please fill all fields for the new project.");
        return;
    }
    const newProject: Project = {
        id: `proj_${Date.now()}`,
        name: newProjectName,
        location: newProjectLocation,
        totalPlots: parseInt(newProjectTotalPlots, 10) || 0,
        availablePlots: parseInt(newProjectTotalPlots, 10) || 0, // Initially all available
        soldPlots: 0,
        status: 'Planning',
        tasks: [],
    };
    setCurrentProjects(prev => [newProject, ...prev]);
    setIsAddProjectModalOpen(false);
    // Reset form
    setNewProjectName('');
    setNewProjectLocation('');
    setNewProjectTotalPlots('');
  };


  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div>
            <CardTitle>Project Management</CardTitle>
            <CardDescription>Oversee all company projects, their status, and associated tasks.</CardDescription>
          </div>
          <div className="flex gap-2">
            {/* <Button variant="outline"><FontAwesomeIcon icon={faFilter} className="mr-2" /> Filter</Button>
            <Button variant="outline"><FontAwesomeIcon icon={faSort} className="mr-2" /> Sort</Button> */}
            <Dialog open={isAddProjectModalOpen} onOpenChange={setIsAddProjectModalOpen}>
                <DialogTrigger asChild>
                    <Button><FontAwesomeIcon icon={faPlusCircle} className="mr-2"/> Add New Project</Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Add New Project</DialogTitle>
                        <DialogDescription>Fill in the details for the new project.</DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleAddProject} className="space-y-4 py-4">
                        <div>
                            <Label htmlFor="new-project-name">Project Name</Label>
                            <Input id="new-project-name" value={newProjectName} onChange={e => setNewProjectName(e.target.value)} required />
                        </div>
                        <div>
                            <Label htmlFor="new-project-location">Location</Label>
                            <Input id="new-project-location" value={newProjectLocation} onChange={e => setNewProjectLocation(e.target.value)} required />
                        </div>
                        <div>
                            <Label htmlFor="new-project-plots">Total Plots</Label>
                            <Input id="new-project-plots" type="number" value={newProjectTotalPlots} onChange={e => setNewProjectTotalPlots(e.target.value)} required min="0" />
                        </div>
                        <DialogFooter>
                            <DialogClose asChild><Button type="button" variant="outline">Cancel</Button></DialogClose>
                            <Button type="submit">Add Project</Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          {currentProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentProjects.map((project) => (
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
                    <p>Available: <span className="font-semibold text-green-600">{project.availablePlots}</span></p>
                    <p>Sold: <span className="font-semibold text-red-600">{project.soldPlots}</span></p>
                    {project.tasks && project.tasks.length > 0 && (
                        <div className="pt-2">
                            <p className="text-xs font-medium text-muted-foreground">Tasks ({project.tasks.length}):</p>
                            {/* Display a summary of tasks or overall progress */}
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
                    {/* <Button variant="ghost" size="sm"><FontAwesomeIcon icon={faEdit} className="mr-2 h-4 w-4"/> Edit</Button> */}
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground">No projects found. Add a new project to get started.</p>
          )}
        </CardContent>
      </Card>

      {/* View Tasks Modal */}
      {selectedProject && selectedProject.tasks && (
        <Dialog open={isViewTasksModalOpen} onOpenChange={setIsViewTasksModalOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Tasks for: {selectedProject.name}</DialogTitle>
              <DialogDescription>Manage and track tasks associated with this project.</DialogDescription>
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
                                {/* TODO: Add actions like Edit Task, Mark Complete */}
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
              {/* <Button>Add New Task</Button> */}
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
