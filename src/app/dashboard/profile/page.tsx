
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
// No icon imports needed if we remove the icon from the button

// Mock user data - replace with actual data fetching
const user = {
  name: "Current User", // Will depend on logged-in user
  email: "user@estatevision.com",
  role: "CEO", // Example role
  avatar: "https://lh3.googleusercontent.com/d/1CM0WXwjnp_Lda6pol4CqdzdMFmCNNkCq", // Placeholder avatar using Danmama logo
  initials: "DS", // Example initials for Danmama SmartHomes
  phone: "123-456-7890",
  bio: "Experienced leader driving growth at EstateVision.",
};


export default function ProfilePage() {
  // Add state for form editing if needed

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>My Profile</CardTitle>
          <CardDescription>View and update your personal information.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
           <div className="flex items-center space-x-4">
              <Avatar className="h-20 w-20">
                <AvatarImage src={user.avatar} alt={user.name} data-ai-hint="user avatar Danmama logo" />
                <AvatarFallback>{user.initials}</AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-2xl font-semibold">{user.name}</h2>
                <p className="text-sm text-muted-foreground">{user.role}</p>
                 {/* Button without icon */}
                <Button variant="outline" size="sm" className="mt-2">Change Avatar</Button>
              </div>
           </div>

           <Separator />

            <form className="space-y-4">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" defaultValue={user.name} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" defaultValue={user.email} disabled /> {/* Usually email is not editable directly */}
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" type="tel" defaultValue={user.phone} />
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="role">Role</Label>
                  <Input id="role" defaultValue={user.role} disabled /> {/* Role is typically managed by admin */}
                </div>
               </div>

                <div className="space-y-2">
                  <Label htmlFor="bio">Bio</Label>
                  <Input id="bio" defaultValue={user.bio} />
                </div>

                <div className="pt-4">
                  <Button type="submit">Update Profile</Button>
                </div>
            </form>

             <Separator />

              {/* Password Change Section */}
             <div>
                 <h3 className="text-lg font-medium mb-2">Change Password</h3>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                     <div className="space-y-2">
                         <Label htmlFor="current-password">Current Password</Label>
                         <Input id="current-password" type="password" />
                    </div>
                    <div className="space-y-2">
                         <Label htmlFor="new-password">New Password</Label>
                         <Input id="new-password" type="password" />
                    </div>
                     <div className="space-y-2">
                         <Label htmlFor="confirm-password">Confirm New Password</Label>
                         <Input id="confirm-password" type="password" />
                    </div>
                 </div>
                  <Button variant="secondary" className="mt-4">Change Password</Button>
            </div>

        </CardContent>
      </Card>
    </div>
  );
}
