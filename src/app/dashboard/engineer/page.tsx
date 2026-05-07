
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHardHat, faSearchLocation, faFilePdf, faTasks, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { projectsMockData, siteInspectionsMockData } from "@/lib/mock-data";

// Mock current engineer ID - replace with actual logged-in engineer identification
const MOCK_ENGINEER_ID = 'eng_samuel_a';

export default function EngineerDashboardPage() {
  const assignedProjects = projectsMockData.filter(p => 
    p.tasks?.some(t => t.assignedTo === MOCK_ENGINEER_ID) || // Projects where engineer has tasks
    siteInspectionsMockData.some(insp => insp.assignedStaffId === MOCK_ENGINEER_ID && insp.projectId === p.id) // Projects engineer inspects
  ).slice(0, 3); // Show a few

  const upcomingInspections = siteInspectionsMockData.filter(
    insp => insp.assignedStaffId === MOCK_ENGINEER_ID && new Date(insp.inspectionDate) >= new Date() && insp.status === 'Scheduled'
  ).slice(0, 3);

  const pendingTasks = projectsMockData
    .flatMap(p => p.tasks || [])
    .filter(t => t.assignedTo === MOCK_ENGINEER_ID && t.status !== 'Completed')
    .slice(0, 3);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Engineer Dashboard</CardTitle>
          <CardDescription>Welcome, Engineer! Manage your projects, inspections, and tasks.</CardDescription>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Assigned Projects Card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2"><FontAwesomeIcon icon={faHardHat} /> My Active Projects</CardTitle>
            <CardDescription>Quick overview of projects you're involved in.</CardDescription>
          </CardHeader>
          <CardContent>
            {assignedProjects.length > 0 ? (
              <ul className="space-y-2">
                {assignedProjects.map(project => (
                  <li key={project.id} className="text-sm p-2 border rounded-md bg-muted/30">
                    <Link href={`/dashboard/engineer/projects?projectId=${project.id}`} className="font-medium hover:underline">{project.name}</Link>
                    <p className="text-xs text-muted-foreground">{project.location} - Status: {project.status}</p>
                  </li>
                ))}
              </ul>
            ) : <p className="text-sm text-muted-foreground">No active projects assigned.</p>}
            <Link href="/dashboard/engineer/projects" passHref>
              <Button variant="link" size="sm" className="mt-3 p-0">View All Projects <FontAwesomeIcon icon={faArrowRight} className="ml-1 h-3 w-3"/></Button>
            </Link>
          </CardContent>
        </Card>

        {/* Upcoming Site Inspections Card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2"><FontAwesomeIcon icon={faSearchLocation} /> Upcoming Inspections</CardTitle>
            <CardDescription>Your scheduled site visits.</CardDescription>
          </CardHeader>
          <CardContent>
            {upcomingInspections.length > 0 ? (
              <ul className="space-y-2">
                {upcomingInspections.map(inspection => (
                  <li key={inspection.id} className="text-sm p-2 border rounded-md bg-muted/30">
                    <p className="font-medium">{inspection.projectName}</p>
                    <p className="text-xs text-muted-foreground">Date: {inspection.inspectionDate}</p>
                  </li>
                ))}
              </ul>
            ) : <p className="text-sm text-muted-foreground">No upcoming inspections.</p>}
             <Link href="/dashboard/engineer/inspections" passHref>
                <Button variant="link" size="sm" className="mt-3 p-0">View All Inspections <FontAwesomeIcon icon={faArrowRight} className="ml-1 h-3 w-3"/></Button>
            </Link>
          </CardContent>
        </Card>
        
        {/* Pending Tasks Card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2"><FontAwesomeIcon icon={faTasks} /> Pending Tasks</CardTitle>
            <CardDescription>Your immediate to-do items.</CardDescription>
          </CardHeader>
          <CardContent>
            {pendingTasks.length > 0 ? (
              <ul className="space-y-2">
                {pendingTasks.map(task => (
                  <li key={task.id} className="text-sm p-2 border rounded-md bg-muted/30">
                    <p className="font-medium">{task.title}</p>
                    <p className="text-xs text-muted-foreground">Due: {task.dueDate} - Priority: {task.priority}</p>
                  </li>
                ))}
              </ul>
            ) : <p className="text-sm text-muted-foreground">No pending tasks.</p>}
             <Link href="/dashboard/engineer/tasks" passHref>
                 <Button variant="link" size="sm" className="mt-3 p-0">View All Tasks <FontAwesomeIcon icon={faArrowRight} className="ml-1 h-3 w-3"/></Button>
            </Link>
          </CardContent>
        </Card>

        {/* Quick Access: Documents Card (Simple Link) */}
        <Card className="md:col-span-2 lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2"><FontAwesomeIcon icon={faFilePdf} /> Technical Documents</CardTitle>
            <CardDescription>Access blueprints, specifications, and guidelines.</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/dashboard/engineer/documents" passHref>
              <Button variant="outline" className="w-full">
                Go to Document Library <FontAwesomeIcon icon={faArrowRight} className="ml-2 h-3 w-3"/>
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
