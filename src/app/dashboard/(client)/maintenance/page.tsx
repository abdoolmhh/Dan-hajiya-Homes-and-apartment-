import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import MaintenanceTimer from "@/components/dashboard/client/maintenance-timer"; // New component
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTools, faHeadset } from "@fortawesome/free-solid-svg-icons";

// Mock data - replace with actual fetching
const maintenanceStatus = {
    isActive: true,
    endDate: new Date(Date.now() + (730 * 24 * 60 * 60 * 1000)), // Example: 730 days from now
    lastServiceDate: new Date(2024, 5, 10),
    nextServiceDueDate: new Date(2024, 11, 10),
    details: "Standard plot maintenance included."
};

export default function MaintenancePage() {

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Plot Maintenance</CardTitle>
          <CardDescription>View your maintenance schedule and status.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            {/* Maintenance Timer / Status */}
           <Card className="bg-muted/30">
                <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                        <FontAwesomeIcon icon={faTools} className="text-primary"/>
                         Maintenance Status
                    </CardTitle>
                     <CardDescription>{maintenanceStatus.details}</CardDescription>
                </CardHeader>
                <CardContent>
                    {maintenanceStatus.isActive ? (
                        <MaintenanceTimer expiryTimestamp={maintenanceStatus.endDate.getTime()} />
                    ) : (
                        <p className="font-semibold text-destructive">Maintenance period has expired.</p>
                    )}
                     <div className="text-sm text-muted-foreground mt-4 space-y-1">
                         <p>Last Service: {maintenanceStatus.lastServiceDate.toLocaleDateString()}</p>
                         <p>Next Scheduled Service: {maintenanceStatus.nextServiceDueDate.toLocaleDateString()}</p>
                     </div>
                </CardContent>
           </Card>

           {/* Request Service Section */}
           <Card>
                <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                        <FontAwesomeIcon icon={faHeadset} className="text-primary"/>
                        Request Service
                     </CardTitle>
                    <CardDescription>Need assistance or have a maintenance request?</CardDescription>
                </CardHeader>
               <CardContent>
                   <p className="mb-4 text-sm">If you require specific maintenance attention or have an issue, please contact support.</p>
                   {/* Replace with actual contact method or ticketing system link */}
                    <Button>Contact Support (Mock)</Button>
               </CardContent>
           </Card>

        </CardContent>
      </Card>
    </div>
  );
}
