import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlusCircle, faEdit, faTrashAlt, faFilter, faUser, faCalendarDay } from '@fortawesome/free-solid-svg-icons'; // Use faTrashAlt, faCalendarDay
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

// Mock Task Data
type TaskStatus = 'Pending' | 'In Progress' | 'Completed';
const mockTasks = [
  { id: 'task_1', title: 'Follow up with Client X', assignedTo: 'Alice Agent', dueDate: '2024-08-10', status: 'Pending' as TaskStatus, priority: 'High' },
  { id: 'task_2', title: 'Prepare Q3 Report', assignedTo: 'Admin User', dueDate: '2024-08-15', status: 'In Progress' as TaskStatus, priority: 'Medium' },
  { id: 'task_3', title: 'Update Website Content', assignedTo: 'Diana Developer', dueDate: '2024-08-05', status: 'Completed' as TaskStatus, priority: 'Low' },
];

// Mock Users for Assignment
const mockAssignableUsers = [
    { id: 'usr_1', name: 'Alice Agent' },
    { id: 'usr_2', name: 'Bob Builder' },
    { id: 'usr_4', name: 'Diana Developer' },
    { id: 'admin_1', name: 'Admin User'},
];

const taskStatuses: TaskStatus[] = ['Pending', 'In Progress', 'Completed'];
const priorities = ['Low', 'Medium', 'High'];

export default function TaskManagementPage() {
  // Add state and functions for form handling, filtering, etc.

  const getStatusBadgeVariant = (status: TaskStatus) => {
    switch (status) {
      case 'Completed': return 'default'; // Green
      case 'In Progress': return 'secondary'; // Dark Gray
      case 'Pending': return 'outline'; // Outline
      default: return 'outline';
    }
  };

   const getPriorityBadgeVariant = (priority: string) => {
    switch (priority) {
      case 'High': return 'destructive';
      case 'Medium': return 'secondary'; // Use secondary (dark gray) or outline
      case 'Low': return 'outline';
      default: return 'outline';
    }
  };


  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Task Management</CardTitle>
            <CardDescription>Assign, track, and manage team tasks.</CardDescription>
          </div>
          <div className="flex gap-2">
             <Button variant="outline"><FontAwesomeIcon icon={faFilter} className="mr-2 h-4 w-4" /> Filter</Button>
             <Dialog>
                <DialogTrigger asChild>
                    <Button><FontAwesomeIcon icon={faPlusCircle} className="mr-2 h-4 w-4" /> New Task</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[500px]">
                  <DialogHeader>
                    <DialogTitle>Create New Task</DialogTitle>
                    <DialogDescription>
                      Assign a new task to a user.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="task-title" className="text-right">
                        Title
                      </Label>
                      <Input id="task-title" placeholder="Task title" className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="task-desc" className="text-right">
                        Description
                      </Label>
                      <Textarea id="task-desc" placeholder="Task description" className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="assignee" className="text-right">
                        Assign To
                      </Label>
                      <Select>
                        <SelectTrigger id="assignee" className="col-span-3">
                          <SelectValue placeholder="Select user" />
                        </SelectTrigger>
                        <SelectContent>
                          {mockAssignableUsers.map(user => (
                            <SelectItem key={user.id} value={user.id}>{user.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="due-date" className="text-right">
                        Due Date
                      </Label>
                       <Input id="due-date" type="date" className="col-span-3" />
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="priority" className="text-right">
                        Priority
                      </Label>
                      <Select>
                        <SelectTrigger id="priority" className="col-span-3">
                          <SelectValue placeholder="Select priority" />
                        </SelectTrigger>
                        <SelectContent>
                          {priorities.map(p => (
                            <SelectItem key={p} value={p}>{p}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="submit">Create Task</Button>
                  </DialogFooter>
                </DialogContent>
             </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                 <TableHead className="w-[50px]"></TableHead> {/* Checkbox */}
                <TableHead>Title</TableHead>
                <TableHead>Assigned To</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Status</TableHead>
                 <TableHead>Priority</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockTasks.map((task) => (
                <TableRow key={task.id} className={task.status === 'Completed' ? 'opacity-60' : ''}>
                    <TableCell>
                        <Checkbox
                        id={`task-${task.id}`}
                        checked={task.status === 'Completed'}
                        // Add onCheckedChange handler
                        />
                    </TableCell>
                  <TableCell className="font-medium">{task.title}</TableCell>
                  <TableCell> <FontAwesomeIcon icon={faUser} className="inline-block mr-1 h-3 w-3 text-muted-foreground"/>{task.assignedTo}</TableCell>
                  <TableCell><FontAwesomeIcon icon={faCalendarDay} className="inline-block mr-1 h-3 w-3 text-muted-foreground"/>{task.dueDate}</TableCell>
                  <TableCell>
                     <Badge variant={getStatusBadgeVariant(task.status)}>{task.status}</Badge>
                  </TableCell>
                  <TableCell>
                      <Badge variant={getPriorityBadgeVariant(task.priority)}>{task.priority}</Badge>
                   </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" className="mr-2">
                       <FontAwesomeIcon icon={faEdit} className="h-4 w-4" />
                      <span className="sr-only">Edit Task</span>
                    </Button>
                    <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive/80">
                       <FontAwesomeIcon icon={faTrashAlt} className="h-4 w-4" />
                       <span className="sr-only">Delete Task</span>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
           {/* Add Pagination if needed */}
        </CardContent>
      </Card>
    </div>
  );
}
