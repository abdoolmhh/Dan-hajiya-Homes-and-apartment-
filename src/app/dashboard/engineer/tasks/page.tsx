
'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTasks, faFilter, faCalendarDay, faPlusCircle } from "@fortawesome/free-solid-svg-icons";
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { projectsMockData, Task as EngineerTask, TaskStatus as EngineerTaskStatus } from '@/lib/mock-data'; // Use specific types
import { Label } from '@/components/ui/label';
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
import { Textarea } from '@/components/ui/textarea';

// Mock current engineer ID
const MOCK_ENGINEER_ID = 'eng_samuel_a';

type FilterType = 'all' | 'pending' | 'in_progress' | 'completed' | 'due_today' | 'overdue';
const priorities: EngineerTask['priority'][] = ['Low', 'Medium', 'High'];
const taskStatuses: EngineerTaskStatus[] = ['Pending', 'In Progress', 'Completed', 'Blocked'];

export default function EngineerTasksPage() {
    const engineerTasks = useMemo(() => {
        return projectsMockData.flatMap(p => p.tasks || []).filter(t => t.assignedTo === MOCK_ENGINEER_ID);
    }, []);
    
    const [tasks, setTasks] = useState<EngineerTask[]>(engineerTasks);
    const [filter, setFilter] = useState<FilterType>('pending');
    const [searchTerm, setSearchTerm] = useState('');
    const [isAddTaskModalOpen, setIsAddTaskModalOpen] = useState(false);

    // Form state for new task
    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [newTaskDescription, setNewTaskDescription] = useState('');
    const [newTaskDueDate, setNewTaskDueDate] = useState('');
    const [newTaskPriority, setNewTaskPriority] = useState<EngineerTask['priority']>('Medium');
    const [newTaskProjectId, setNewTaskProjectId] = useState(''); // To link task to a project


    const toggleTaskCompletion = (id: string) => {
        setTasks(currentTasks => currentTasks.map(task =>
            task.id === id ? { ...task, status: task.status === 'Completed' ? 'In Progress' : 'Completed', progress: task.status === 'Completed' ? (task.progress || 0) : 100 } : task
        ));
    };

    const handleAddTask = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTaskTitle.trim() || !newTaskDueDate || !newTaskProjectId) {
            alert("Title, Due Date, and Project ID are required.");
            return;
        }
        const newTask: EngineerTask = {
            id: `task_eng_${Date.now()}`,
            title: newTaskTitle,
            description: newTaskDescription,
            assignedTo: MOCK_ENGINEER_ID,
            dueDate: newTaskDueDate,
            status: 'Pending',
            priority: newTaskPriority,
            progress: 0,
        };
        setTasks(prev => [newTask, ...prev]); // Add to local state
        // In a real app, also add this task to the relevant project in projectsMockData or backend
        setIsAddTaskModalOpen(false);
        // Reset form
        setNewTaskTitle(''); setNewTaskDescription(''); setNewTaskDueDate(''); setNewTaskPriority('Medium'); setNewTaskProjectId('');
    };

     const getPriorityBadgeVariant = (priority: string) => {
        switch (priority) {
        case 'High': return 'destructive';
        case 'Medium': return 'secondary';
        case 'Low': return 'outline';
        default: return 'outline';
        }
    };
    const getStatusBadgeVariant = (status: EngineerTaskStatus) => {
        switch (status) {
            case 'Completed': return 'default';
            case 'In Progress': return 'secondary';
            case 'Pending': return 'outline';
            case 'Blocked': return 'destructive';
            default: return 'outline';
        }
    };

    const today = new Date().toISOString().split('T')[0];

    const filteredTasks = tasks.filter(task => {
        const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             (task.description && task.description.toLowerCase().includes(searchTerm.toLowerCase()));
        
        let matchesFilter = true;
        switch (filter) {
            case 'pending': matchesFilter = task.status === 'Pending'; break;
            case 'in_progress': matchesFilter = task.status === 'In Progress'; break;
            case 'completed': matchesFilter = task.status === 'Completed'; break;
            case 'due_today': matchesFilter = task.status !== 'Completed' && task.dueDate === today; break;
            case 'overdue': matchesFilter = task.status !== 'Completed' && task.dueDate && task.dueDate < today; break;
        }
        return matchesSearch && matchesFilter;
    }).sort((a, b) => (a.dueDate || '9999-12-31').localeCompare(b.dueDate || '9999-12-31'));

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                        <CardTitle className="flex items-center gap-2"><FontAwesomeIcon icon={faTasks} /> My Engineering Tasks</CardTitle>
                        <CardDescription>Manage all tasks assigned to you across various projects.</CardDescription>
                    </div>
                    <div className="flex items-center gap-2 w-full sm:w-auto">
                        <div className="relative flex-grow sm:flex-grow-0">
                             <FontAwesomeIcon icon={faSearch} className="absolute left-2.5 top-3 h-4 w-4 text-muted-foreground" />
                            <Input
                                type="search"
                                placeholder="Search tasks..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-8 w-full sm:w-[200px]"
                            />
                         </div>
                        <Select value={filter} onValueChange={(value) => setFilter(value as FilterType)}>
                            <SelectTrigger className="w-full sm:w-[150px]"> <SelectValue placeholder="Filter tasks" /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="pending">Pending</SelectItem>
                                <SelectItem value="in_progress">In Progress</SelectItem>
                                <SelectItem value="completed">Completed</SelectItem>
                                <SelectItem value="due_today">Due Today</SelectItem>
                                <SelectItem value="overdue">Overdue</SelectItem>
                                <SelectItem value="all">All Tasks</SelectItem>
                            </SelectContent>
                        </Select>
                        <Button onClick={() => setIsAddTaskModalOpen(true)}>
                            <FontAwesomeIcon icon={faPlusCircle} className="mr-2"/> Add Task
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2">
                        {filteredTasks.length > 0 ? filteredTasks.map(task => (
                            <div key={task.id} className={`flex items-start gap-3 p-3 border rounded-md ${task.status === 'Completed' ? 'bg-muted/40' : 'bg-card'}`}>
                                <Checkbox
                                    id={`task-${task.id}`}
                                    checked={task.status === 'Completed'}
                                    onCheckedChange={() => toggleTaskCompletion(task.id)}
                                    className="mt-1"
                                />
                                <div className="flex-grow">
                                    <label htmlFor={`task-${task.id}`} className={`font-medium text-sm ${task.status === 'Completed' ? 'line-through text-muted-foreground' : ''}`}>
                                        {task.title}
                                    </label>
                                    {task.description && <p className="text-xs text-muted-foreground">{task.description}</p>}
                                     <p className="text-xs text-muted-foreground">Project: {projectsMockData.find(p => p.tasks?.some(t => t.id === task.id))?.name || 'N/A'}</p>
                                </div>
                                <div className="flex flex-col items-end gap-1 shrink-0">
                                    <Badge variant={getStatusBadgeVariant(task.status)} className="text-xs">{task.status}</Badge>
                                    <Badge variant={getPriorityBadgeVariant(task.priority)} className="text-xs">{task.priority}</Badge>
                                    {task.dueDate && (
                                        <Badge variant={task.dueDate < today && task.status !== 'Completed' ? "destructive" : "secondary"} className="text-xs">
                                            <FontAwesomeIcon icon={faCalendarDay} className="mr-1" />
                                            {task.dueDate === today ? 'Today' : task.dueDate}
                                        </Badge>
                                    )}
                                </div>
                            </div>
                        )) : (
                            <p className="text-sm text-muted-foreground text-center py-6">No tasks match the current filter.</p>
                        )}
                    </div>
                </CardContent>
            </Card>

            {/* Add Task Modal */}
            <Dialog open={isAddTaskModalOpen} onOpenChange={setIsAddTaskModalOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Add New Engineering Task</DialogTitle>
                        <DialogDescription>Assign a new task to yourself for a specific project.</DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleAddTask} className="space-y-4 py-4">
                        <div>
                            <Label htmlFor="newTaskTitle">Task Title *</Label>
                            <Input id="newTaskTitle" value={newTaskTitle} onChange={e => setNewTaskTitle(e.target.value)} required/>
                        </div>
                        <div>
                            <Label htmlFor="newTaskProjectId">Link to Project *</Label>
                             <Select value={newTaskProjectId} onValueChange={setNewTaskProjectId} required>
                                <SelectTrigger id="newTaskProjectId"><SelectValue placeholder="Select project" /></SelectTrigger>
                                <SelectContent>
                                    {projectsMockData.map(p => <SelectItem key={p.id} value={p.id}>{p.name} ({p.location})</SelectItem>)}
                                </SelectContent>
                            </Select>
                        </div>
                        <div>
                            <Label htmlFor="newTaskDescription">Description (Optional)</Label>
                            <Textarea id="newTaskDescription" value={newTaskDescription} onChange={e => setNewTaskDescription(e.target.value)} />
                        </div>
                        <div>
                            <Label htmlFor="newTaskDueDate">Due Date *</Label>
                            <Input id="newTaskDueDate" type="date" value={newTaskDueDate} onChange={e => setNewTaskDueDate(e.target.value)} required min={today}/>
                        </div>
                        <div>
                            <Label htmlFor="newTaskPriority">Priority *</Label>
                            <Select value={newTaskPriority} onValueChange={val => setNewTaskPriority(val as EngineerTask['priority'])} required>
                                <SelectTrigger id="newTaskPriority"><SelectValue /></SelectTrigger>
                                <SelectContent>{priorities.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}</SelectContent>
                            </Select>
                        </div>
                        <DialogFooter>
                            <DialogClose asChild><Button type="button" variant="outline">Cancel</Button></DialogClose>
                            <Button type="submit">Add Task</Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    );
}
