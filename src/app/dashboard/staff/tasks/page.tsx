'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faFilter, faList, faThLarge, faCalendarDay } from "@fortawesome/free-solid-svg-icons";
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// Mock Task Data (similar to preview, but potentially more comprehensive)
interface Task {
    id: string;
    text: string;
    completed: boolean;
    dueDate: string | null;
    priority: 'Low' | 'Medium' | 'High';
    category: 'Follow-up' | 'Paperwork' | 'Meeting Prep' | 'Other'; // Example categories
}

const mockTasksData: Task[] = [
    { id: 't1', text: 'Follow up with Client A (Plot 45B)', completed: false, dueDate: '2024-08-01', priority: 'High', category: 'Follow-up' },
    { id: 't3', text: 'Submit deed paperwork for Client B', completed: false, dueDate: '2024-08-02', priority: 'Medium', category: 'Paperwork' },
    { id: 't4', text: 'Prepare weekly report', completed: true, dueDate: '2024-07-30', priority: 'Low', category: 'Other' },
    { id: 't5', text: 'Research Zone C pricing', completed: false, dueDate: '2024-08-05', priority: 'Medium', category: 'Other' },
    { id: 't6', text: 'Schedule team meeting', completed: false, dueDate: null, priority: 'Low', category: 'Meeting Prep' },
];

type ViewMode = 'list' | 'kanban'; // Add kanban later if needed
type FilterType = 'all' | 'pending' | 'completed' | 'due_today' | 'overdue';

export default function StaffTasksPage() {
    const [tasks, setTasks] = useState<Task[]>(mockTasksData);
    const [viewMode, setViewMode] = useState<ViewMode>('list');
    const [filter, setFilter] = useState<FilterType>('pending');
    const [newTaskText, setNewTaskText] = useState('');
    const [newTaskDueDate, setNewTaskDueDate] = useState('');
    const [newTaskPriority, setNewTaskPriority] = useState<'Low' | 'Medium' | 'High'>('Medium');

    const toggleTaskCompletion = (id: string) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        ));
    };

    const handleAddTask = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTaskText.trim()) return;
        const newTask: Task = {
            id: `task_${Date.now()}`,
            text: newTaskText,
            completed: false,
            dueDate: newTaskDueDate || null,
            priority: newTaskPriority,
            category: 'Other', // Default category or add category selection
        };
        setTasks([newTask, ...tasks]);
        setNewTaskText('');
        setNewTaskDueDate('');
        setNewTaskPriority('Medium');
    };

     const getPriorityBadgeVariant = (priority: string) => {
        switch (priority) {
        case 'High': return 'destructive';
        case 'Medium': return 'secondary';
        case 'Low': return 'outline';
        default: return 'outline';
        }
    };

    const today = new Date().toISOString().split('T')[0];

    const filteredTasks = tasks.filter(task => {
        switch (filter) {
            case 'pending': return !task.completed;
            case 'completed': return task.completed;
            case 'due_today': return !task.completed && task.dueDate === today;
            case 'overdue': return !task.completed && task.dueDate && task.dueDate < today;
            case 'all':
            default: return true;
        }
    }).sort((a, b) => (a.dueDate || '9999-12-31').localeCompare(b.dueDate || '9999-12-31')); // Sort by due date

    return (
        <>
            <div className="space-y-6">
                <Card>
                    <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div>
                            <CardTitle>My Tasks</CardTitle>
                            <CardDescription>Manage all your assigned tasks and deadlines.</CardDescription>
                        </div>
                        <div className="flex items-center gap-2 w-full sm:w-auto">
                            <Select value={filter} onValueChange={(value) => setFilter(value as FilterType)}>
                                <SelectTrigger className="w-full sm:w-[150px]">
                                    <SelectValue placeholder="Filter tasks" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="pending">Pending</SelectItem>
                                    <SelectItem value="completed">Completed</SelectItem>
                                    <SelectItem value="due_today">Due Today</SelectItem>
                                    <SelectItem value="overdue">Overdue</SelectItem>
                                    <SelectItem value="all">All Tasks</SelectItem>
                                </SelectContent>
                            </Select>
                            {/* View Mode Toggle (implement later) */}
                            {/* <Button variant="outline" size="icon" onClick={() => setViewMode(viewMode === 'list' ? 'kanban' : 'list')}>
                                <FontAwesomeIcon icon={viewMode === 'list' ? faThLarge : faList} />
                            </Button> */}
                        </div>
                    </CardHeader>
                    <CardContent>
                        {/* Add New Task Inline Form */}
                        <form onSubmit={handleAddTask} className="flex flex-wrap items-end gap-2 mb-6 pb-4 border-b">
                            <div className="flex-grow space-y-1 min-w-[200px]">
                                <label htmlFor="new-task-text" className="text-xs font-medium">New Task</label>
                                <Input
                                    id="new-task-text"
                                    placeholder="Task description..."
                                    value={newTaskText}
                                    onChange={(e) => setNewTaskText(e.target.value)}

                                />
                            </div>
                            <div className="space-y-1">
                                <label htmlFor="new-task-due" className="text-xs font-medium">Due Date</label>
                                <Input
                                    id="new-task-due"
                                    type="date"
                                    value={newTaskDueDate}
                                    onChange={(e) => setNewTaskDueDate(e.target.value)}
                                    className="w-auto"
                                    min={today}
                                />
                            </div>
                            <div className="space-y-1">
                                <label htmlFor="new-task-priority" className="text-xs font-medium">Priority</label>
                                <Select value={newTaskPriority} onValueChange={(value) => setNewTaskPriority(value as 'Low' | 'Medium' | 'High')}>
                                    <SelectTrigger id="new-task-priority" className="w-[120px]">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Low">Low</SelectItem>
                                        <SelectItem value="Medium">Medium</SelectItem>
                                        <SelectItem value="High">High</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <Button type="submit" className="shrink-0">
                                <FontAwesomeIcon icon={faPlus} className="mr-2 h-4 w-4"/> Add
                            </Button>
                        </form>

                        {/* Task List View */}
                        {viewMode === 'list' && (
                            <div className="space-y-2">
                                {filteredTasks.length > 0 ? filteredTasks.map(task => (
                                    <div key={task.id} className={`flex items-center gap-3 p-3 border rounded-md ${task.completed ? 'bg-muted/40' : 'bg-card'}`}>
                                        <Checkbox
                                            id={`task-${task.id}`}
                                            checked={task.completed}
                                            onCheckedChange={() => toggleTaskCompletion(task.id)}
                                        />
                                        <label
                                            htmlFor={`task-${task.id}`}
                                            className={`flex-grow text-sm ${task.completed ? 'line-through text-muted-foreground' : ''}`}
                                        >
                                            {task.text}
                                        </label>
                                        <Badge variant={getPriorityBadgeVariant(task.priority)}>{task.priority}</Badge>
                                        {task.dueDate && (
                                            <Badge variant={task.dueDate < today && !task.completed ? "destructive" : "secondary"} className="text-xs shrink-0">
                                                <FontAwesomeIcon icon={faCalendarDay} className="mr-1" />
                                                {task.dueDate === today ? 'Today' : task.dueDate}
                                            </Badge>
                                        )}
                                        {/* Add Edit/Delete buttons */}
                                        {/* <Button variant="ghost" size="icon" className="h-7 w-7"><FontAwesomeIcon icon={faEdit} className="h-4 w-4"/></Button> */}
                                    </div>
                                )) : (
                                    <p className="text-sm text-muted-foreground text-center py-6">No tasks match the current filter.</p>
                                )}
                            </div>
                        )}

                        {/* Kanban View Placeholder */}
                        {viewMode === 'kanban' && (
                            <div className="text-center text-muted-foreground py-10">
                                Kanban view coming soon!
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
