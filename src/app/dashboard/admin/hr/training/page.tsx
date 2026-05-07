
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUpload, faEdit, faTrashAlt, faPlayCircle, faBookOpen } from '@fortawesome/free-solid-svg-icons';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

// Mock Training Modules Data
const mockModules = [
  { id: 'train_1', title: "Diaspora Sales Tactics", description: "Effective strategies for engaging overseas clients.", format: "Video/PDF", duration: "45 mins", icon: faBookOpen },
  { id: 'train_2', title: "CRM Usage Guide", description: "Learn how to use the EstateVision CRM effectively.", format: "Interactive Guide", duration: "30 mins", icon: faBookOpen },
  { id: 'train_3', title: "Legal Compliance Basics", description: "Understanding key legal aspects in real estate sales.", format: "PDF", duration: "60 mins", icon: faBookOpen },
];

export default function TrainingModulesPage() {
  // Add state and functions for uploading, managing modules

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Training Modules</CardTitle>
            <CardDescription>Upload and manage training materials for staff.</CardDescription>
          </div>
           {/* Add Dialog Trigger for New Module */}
           <Button><FontAwesomeIcon icon={faUpload} className="mr-2 h-4 w-4"/> Upload New Module (Mock)</Button>
        </CardHeader>
        <CardContent>
          {mockModules.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {mockModules.map((module) => (
                <Card key={module.id} className="flex flex-col">
                  <CardHeader className="flex-row items-center gap-4 pb-2">
                      <FontAwesomeIcon icon={module.icon} className="h-8 w-8 text-primary" />
                      <div>
                          <CardTitle className="text-lg">{module.title}</CardTitle>
                          <CardDescription>Format: {module.format} | Duration: {module.duration}</CardDescription>
                      </div>
                  </CardHeader>
                  <CardContent className="flex-grow pt-2 pb-4">
                    <p className="text-sm text-muted-foreground">{module.description}</p>
                     {/* Add assignment tracking info if needed */}
                  </CardContent>
                  <CardFooter className="pt-2 flex gap-2 justify-end border-t mt-auto">
                      <Button variant="secondary" size="sm" title="Start/View Module">
                           <FontAwesomeIcon icon={faPlayCircle} className="mr-2 h-4 w-4"/> View
                       </Button>
                       <Button variant="ghost" size="icon" className="h-8 w-8" title="Edit Module">
                           <FontAwesomeIcon icon={faEdit} className="h-4 w-4"/>
                       </Button>
                        <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive/80 h-8 w-8" title="Delete Module">
                            <FontAwesomeIcon icon={faTrashAlt} className="h-4 w-4"/>
                       </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-8">No training modules uploaded yet.</p>
          )}

            {/* Placeholder for Upload Form (could be in a Dialog) */}
           <div className="mt-8 p-4 border rounded-md bg-muted/20">
                <h3 className="font-medium mb-3">Upload New Module (Placeholder)</h3>
                <div className="grid gap-4">
                    <div className="space-y-1">
                        <Label htmlFor="module-title">Module Title</Label>
                        <Input id="module-title" placeholder="e.g., Advanced Negotiation Skills"/>
                    </div>
                     <div className="space-y-1">
                        <Label htmlFor="module-desc">Description</Label>
                        <Textarea id="module-desc" placeholder="Brief description of the module content"/>
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="module-file">Module File (Video, PDF, Link)</Label>
                        <Input id="module-file" type="file"/>
                    </div>
                    <Button className="w-fit">Upload Module</Button>
                </div>
           </div>

        </CardContent>
      </Card>
    </div>
  );
}
