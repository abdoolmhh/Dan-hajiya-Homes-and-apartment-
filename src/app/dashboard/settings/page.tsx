import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

export default function SettingsPage() {
  // Add state for settings values

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Settings</CardTitle>
          <CardDescription>Manage your application preferences.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
           {/* Appearance Settings */}
           <div className="space-y-4">
              <h3 className="text-lg font-medium">Appearance</h3>
              <Separator />
              <div className="flex items-center justify-between rounded-lg border p-4">
                <div>
                   <Label htmlFor="theme-mode" className="font-semibold">Theme Mode</Label>
                   <p className="text-sm text-muted-foreground">
                      Select your preferred theme (Light/Dark). Currently defaults to Dark.
                   </p>
                 </div>
                 {/* Theme switcher (requires more logic for actual switching) */}
                 <Select defaultValue="dark">
                    <SelectTrigger id="theme-mode" className="w-[180px]">
                       <SelectValue placeholder="Select theme" />
                    </SelectTrigger>
                    <SelectContent>
                       <SelectItem value="light">Light</SelectItem>
                       <SelectItem value="dark">Dark</SelectItem>
                       <SelectItem value="system">System</SelectItem>
                    </SelectContent>
                 </Select>
              </div>
           </div>

            {/* Notification Settings */}
           <div className="space-y-4">
              <h3 className="text-lg font-medium">Notifications</h3>
              <Separator />
              <div className="flex items-center justify-between rounded-lg border p-4">
                 <div>
                    <Label htmlFor="email-notifications" className="font-semibold">Email Notifications</Label>
                    <p className="text-sm text-muted-foreground">
                       Receive important updates via email.
                    </p>
                  </div>
                 <Switch id="email-notifications" defaultChecked />
              </div>
              <div className="flex items-center justify-between rounded-lg border p-4">
                 <div>
                    <Label htmlFor="in-app-notifications" className="font-semibold">In-App Alerts</Label>
                    <p className="text-sm text-muted-foreground">
                      Show notifications within the dashboard.
                    </p>
                  </div>
                 <Switch id="in-app-notifications" defaultChecked />
              </div>
               <div className="flex items-center justify-between rounded-lg border p-4">
                 <div>
                    <Label htmlFor="low-inventory-alerts" className="font-semibold">Low Inventory Alerts</Label>
                    <p className="text-sm text-muted-foreground">
                      Get notified when plot inventory is low (CEO/Admin).
                    </p>
                  </div>
                 <Switch id="low-inventory-alerts" /> {/* Default off for example */}
              </div>
           </div>

            {/* Account Settings */}
            <div className="space-y-4">
                <h3 className="text-lg font-medium">Account</h3>
                <Separator />
                <div className="rounded-lg border p-4">
                  <Label className="font-semibold">Delete Account</Label>
                  <p className="text-sm text-muted-foreground mb-3">
                     Permanently delete your account and all associated data. This action cannot be undone.
                   </p>
                   <Button variant="destructive">Delete My Account</Button>
                </div>
            </div>

        </CardContent>
      </Card>
    </div>
  );
}
