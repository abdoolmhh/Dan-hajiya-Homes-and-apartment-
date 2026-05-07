
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSolarPanel, faDumbbell, faWifi, faUserTie, faEnvelope, faPhone } from "@fortawesome/free-solid-svg-icons";
import { Separator } from "@/components/ui/separator";

// Mock Data - Replace with actual data fetching
const amenities = [
  { name: "Solar Power Backup", icon: faSolarPanel, description: "Reliable and eco-friendly power solution." },
  { name: "Fitness Center Access", icon: faDumbbell, description: "Fully equipped gym available to residents." },
  { name: "High-Speed Internet", icon: faWifi, description: "Community-wide fiber optic internet access." },
];

const assignedEngineers = [
  { id: 'eng_1', name: "Engr. Samuel Adekunle", role: "Electrical Engineer", email: "samuel.a@estatevision.com", phone: "08012345678", avatar: "https://picsum.photos/seed/samuel/100" },
  { id: 'eng_2', name: "Engr. Binta Bello", role: "Civil Engineer", email: "binta.b@estatevision.com", phone: "08098765432", avatar: "https://picsum.photos/seed/binta/100" },
];

export default function AmenitiesPage() {

  return (
    <div className="space-y-6">
      {/* Amenities Section */}
      <Card>
        <CardHeader>
          <CardTitle>Available Amenities</CardTitle>
          <CardDescription>Services and facilities provided with your property.</CardDescription>
        </CardHeader>
        <CardContent>
           {amenities.length > 0 ? (
                <ul className="space-y-4">
                    {amenities.map((amenity, index) => (
                        <li key={index} className="flex items-start gap-4 p-4 border rounded-md bg-muted/20">
                            <FontAwesomeIcon icon={amenity.icon} className="h-6 w-6 text-primary mt-1" />
                            <div>
                                <h3 className="font-semibold">{amenity.name}</h3>
                                <p className="text-sm text-muted-foreground">{amenity.description}</p>
                            </div>
                        </li>
                    ))}
                </ul>
           ) : (
               <p className="text-muted-foreground">No specific amenities listed for your property.</p>
           )}
        </CardContent>
      </Card>

       {/* Assigned Engineers Section */}
      <Card>
        <CardHeader>
          <CardTitle>Assigned Engineers</CardTitle>
          <CardDescription>Contact information for key engineering personnel.</CardDescription>
        </CardHeader>
        <CardContent>
           {assignedEngineers.length > 0 ? (
                <div className="space-y-6">
                    {assignedEngineers.map((engineer) => (
                        <div key={engineer.id} className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 border rounded-md">
                           <Avatar className="h-12 w-12">
                                <AvatarImage src={engineer.avatar} alt={engineer.name} />
                                <AvatarFallback>{engineer.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                           </Avatar>
                            <div className="flex-grow">
                                <h3 className="font-semibold">{engineer.name}</h3>
                                <p className="text-sm text-primary font-medium">{engineer.role}</p>
                            </div>
                            <Separator orientation="vertical" className="h-10 hidden sm:block" />
                             <div className="space-y-1 text-sm text-muted-foreground mt-2 sm:mt-0">
                               <div className="flex items-center gap-2">
                                   <FontAwesomeIcon icon={faEnvelope} className="w-4 h-4"/>
                                   <a href={`mailto:${engineer.email}`} className="hover:text-primary">{engineer.email}</a>
                               </div>
                                <div className="flex items-center gap-2">
                                   <FontAwesomeIcon icon={faPhone} className="w-4 h-4"/>
                                   <a href={`tel:${engineer.phone}`} className="hover:text-primary">{engineer.phone}</a>
                               </div>
                            </div>
                        </div>
                    ))}
                </div>
           ) : (
               <p className="text-muted-foreground">No engineers specifically assigned or information unavailable.</p>
           )}
        </CardContent>
      </Card>
    </div>
  );
}
