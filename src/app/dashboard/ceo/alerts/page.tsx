import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import AlertsPanel from "@/components/dashboard/ceo/AlertsPanel";
// Remove Button if Mark All Read is handled within AlertsPanel

export default function CeoAlertsPage() {

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
           <CardTitle>Alerts & Notifications</CardTitle>
           <CardDescription>All important messages, warnings, and system updates.</CardDescription>
           {/* Mark All Read button might be inside AlertsPanel now */}
        </CardHeader>
        <CardContent>
           {/* Render the full AlertsPanel component */}
           <AlertsPanel />
        </CardContent>
      </Card>
    </div>
  );
}
