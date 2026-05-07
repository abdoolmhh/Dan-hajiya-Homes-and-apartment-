'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faClock, faCalendarDay } from "@fortawesome/free-solid-svg-icons";
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

// Mock data - replace with actual fetching for the logged-in user
const mockTasks = [
    { id: 't1', text: 'Follow up with Client A (Plot 45B)', completed: false, type: 'task' as const, dueDate: '2024-08-01' },
    { id: 't2', text: 'Tour at 2PM (Dan Mama City - VIP Zone)', completed: false, type: 'appointment' as const, time: '14:00', dueDate: null }, // Added dueDate: null for consistency
    { id: 't3', text: 'Submit deed paperwork for Client B', completed: false, type: 'task' as const, dueDate: '2024-08-02' },
    { id: 't4', text: 'Prepare weekly report', completed: true, type: 'task' as const, dueDate: '2024-07-30' },
];

// Define a more specific type for tasks/appointments
type ScheduleItem = {
  id: string;
  text: string;
  completed: boolean;
  type: 'task' | 'appointment';
  dueDate: string | null; // Can be null for appointments without a specific due date
  time?: string; // Optional time, mainly for appointments
};


export default function TaskAppointmentTracker() {
    const [tasks, setTasks] = useState<ScheduleItem[]>(mockTasks); // Use the specific type
    const [newTaskText, setNewTaskText] = useState('');
    const [newTaskDueDate, setNewTaskDueDate] = useState(''); // For the quick add input

    const toggleTaskCompletion = (id: string) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        ));
    };

    const handleAddTask = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTaskText.trim()) return;

        const newTask: ScheduleItem = {
            id: `t${Date.now()}`,
            text: newTaskText,
            completed: false,
            type: 'task', // Default new items are tasks
            dueDate: newTaskDueDate || new Date().toISOString().split('T')[0], // Default to today if no date
        };
        setTasks([newTask, ...tasks]); // Add to the top
        setNewTaskText('');
        setNewTaskDueDate('');
    };

    const today = new Date().toISOString().split('T')[0]; // Get today's date in YYYY-MM-DD format

    return (
        <Card>
            <CardHeader>
                <CardTitle>Today's Tasks &amp; Appointments</CardTitle>
                <CardDescription>Manage your daily schedule and to-do list.</CardDescription>
            </CardHeader>
            <CardContent>
                {/* Quick Add Task Form */}
                <form onSubmit={handleAddTask} className="flex items-center gap-2 mb-4 pb-4 border-b">
                    <Input
                        placeholder="Add a new task..."
                        value={newTaskText}
                        onChange={(e) => setNewTaskText(e.target.value)}
                        className="flex-grow"
                        aria-label="New task description"
                    />
                    <Input
                        type="date"
                        value={newTaskDueDate}
                        onChange={(e) => setNewTaskDueDate(e.target.value)}
                        className="w-auto text-sm"
                        min={today} // Optional: prevent selecting past dates
                        aria-label="New task due date"
                    />
                    <Button type="submit" size="icon" aria-label="Add task">
                        <FontAwesomeIcon icon={faPlus} />
                    </Button>
                </form>

                {/* Task/Appointment List */}
                <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                    {tasks.filter(task => !task.completed || task.dueDate === today || task.type === 'appointment').length > 0 ? ( // Show incomplete or appointments/tasks due today
                        tasks
                            .sort((a, b) => (a.completed ? 1 : -1)) // Keep completed at the bottom slightly
                            .map(task => (
                                <div key={task.id} className="flex items-center gap-3 p-2 rounded hover:bg-muted/50">
                                    <Checkbox
                                        id={`task-${task.id}`}
                                        checked={task.completed}
                                        onCheckedChange={() => toggleTaskCompletion(task.id)}
                                        aria-label={`Mark task ${task.text} as ${task.completed ? 'incomplete' : 'complete'}`}
                                    />
                                    <label
                                        htmlFor={`task-${task.id}`}
                                        className={`flex-grow text-sm cursor-pointer ${task.completed ? 'line-through text-muted-foreground' : ''}`}
                                    >
                                        {task.text}
                                    </label>
                                    {task.type === 'appointment' && task.time && (
                                        <Badge variant="outline" className="text-xs shrink-0">
                                            <FontAwesomeIcon icon={faClock} className="mr-1" />
                                            {task.time}
                                        </Badge>
                                    )}
                                    {task.type === 'task' && task.dueDate && (
                                        <Badge variant={task.dueDate < today && !task.completed ? "destructive" : "secondary"} className="text-xs shrink-0">
                                            <FontAwesomeIcon icon={faCalendarDay} className="mr-1" />
                                            {task.dueDate === today ? 'Today' : task.dueDate}
                                        </Badge>
                                    )}
                                </div>
                            ))
                    ) : (
                        <p className="text-sm text-muted-foreground text-center py-4">No pending tasks or appointments for today.</p>
                    )}
                </div>
                <div className="mt-4 text-right">
                    <Link href="/dashboard/staff/tasks">
                        <Button variant="link" size="sm">View All Tasks</Button>
                    </Link>
                </div>
            </CardContent>
        </Card>
    );
}
