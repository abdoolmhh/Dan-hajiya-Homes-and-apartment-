
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { projectsMockData, Project } from "@/lib/mock-data";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTasks, faChartLine } from "@fortawesome/free-solid-svg-icons";

const getStatusColor = (status: Project['status']) => {
    switch (status) {
        case 'Planning': return 'bg-yellow-500';
        case 'Development': return 'bg-blue-500';
        case 'Selling': return 'bg-green-500';
        case 'Completed': return 'bg-gray-500';
        case 'On Hold': return 'bg-red-500';
        default: return 'bg-gray-400';
    }
};

export default function CeoProjectsPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Company Projects Overview</CardTitle>
          <CardDescription>Summary of all ongoing and completed real estate projects.</CardDescription>
        </CardHeader>
        <CardContent>
          {projectsMockData.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projectsMockData.map((project) => (
                <Card key={project.id} className="flex flex-col overflow-hidden">
                  {project.imageUrl && (
                    <div className="relative h-48 w-full">
                      <Image
                        src={project.imageUrl}
                        alt={project.name}
                        layout="fill"
                        objectFit="cover"
                        data-ai-hint={project.dataAiHint || "project image"}
                      />
                       {project.status && (
                           <span className={`absolute top-2 right-2 px-2 py-1 text-xs text-white rounded ${getStatusColor(project.status)}`}>
                               {project.status}
                           </span>
                       )}
                    </div>
                  )}
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">{project.name}</CardTitle>
                    <CardDescription>{project.location}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow text-sm space-y-1">
                    <p>Total Plots: <span className="font-semibold">{project.totalPlots}</span></p>
                    <p>Available: <span className="font-semibold text-green-600">{project.availablePlots}</span></p>
                    <p>Sold: <span className="font-semibold text-red-600">{project.soldPlots}</span></p>
                    {project.description && <p className="text-xs text-muted-foreground pt-1 line-clamp-2">{project.description}</p>}
                  </CardContent>
                  <CardContent className="border-t pt-3">
                    <div className="flex justify-between items-center">
                        <span className="text-xs text-muted-foreground">Tasks: {project.tasks?.length || 0}</span>
                        {/* Link to a detailed project view if it exists */}
                        {/* <Link href={`/dashboard/ceo/projects/${project.id}`}>
                           <Button variant="outline" size="sm">View Details</Button>
                        </Link> */}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground">No projects found.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
