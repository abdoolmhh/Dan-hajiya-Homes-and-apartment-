import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilePdf, faRulerCombined, faTag, faFilter, faSort } from "@fortawesome/free-solid-svg-icons";
import ClientPlotMap from "@/components/dashboard/client/client-plot-map"; // Assuming this component exists

// Mock data for client's properties - replace with actual data fetching
const clientProperties = [
  { id: 'A-12', zone: 'A', size: 550, price: 1200000, deedLink: '/mock-deeds/deed-a12.pdf', status: 'Owned' },
  // Add more properties if the client owns multiple
];

export default function MyPropertiesPage() {

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>My Properties</CardTitle>
          <CardDescription>Details of the plots you own in Dan Mama City.</CardDescription>
        </CardHeader>
        <CardContent>
          {/* Add Filter/Sort Controls if needed */}
          {/* <div className="flex items-center gap-2 mb-4">
              <Button variant="outline" size="sm"><FontAwesomeIcon icon={faFilter} className="mr-2 h-4 w-4"/> Filter</Button>
              <Button variant="outline" size="sm"><FontAwesomeIcon icon={faSort} className="mr-2 h-4 w-4"/> Sort</Button>
          </div> */}

          {clientProperties.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
               {/* Property List */}
              <div className="space-y-4">
                 {clientProperties.map((plot) => (
                  <Card key={plot.id} className="overflow-hidden">
                     <CardHeader>
                      <CardTitle>Plot {plot.id}</CardTitle>
                      <CardDescription>Zone: {plot.zone}</CardDescription>
                    </CardHeader>
                     <CardContent className="space-y-2 text-sm">
                       <p className="flex items-center gap-2">
                         <FontAwesomeIcon icon={faRulerCombined} className="w-4 h-4 text-muted-foreground" />
                         Size: {plot.size} sqm
                       </p>
                       <p className="flex items-center gap-2">
                         <FontAwesomeIcon icon={faTag} className="w-4 h-4 text-muted-foreground" />
                         Purchase Price: NGN {plot.price.toLocaleString()} {/* Assuming NGN */}
                       </p>
                        <p className="text-xs text-green-500 font-medium">Status: {plot.status}</p>
                    </CardContent>
                    <CardFooter>
                       <a href={plot.deedLink} download target="_blank" rel="noopener noreferrer">
                          <Button variant="secondary" size="sm">
                            <FontAwesomeIcon icon={faFilePdf} className="mr-2 h-4 w-4"/> Download Deed
                          </Button>
                       </a>
                    </CardFooter>
                  </Card>
                 ))}
              </div>

               {/* Interactive Map */}
               <Card>
                   <CardHeader>
                       <CardTitle>Plot Location</CardTitle>
                        <CardDescription>Visual representation of your plot(s).</CardDescription>
                   </CardHeader>
                   <CardContent className="h-[400px] p-0">
                      {/* Embed the Map Component */}
                      <ClientPlotMap ownedPlotIds={clientProperties.map(p => p.id)} />
                   </CardContent>
               </Card>
            </div>
          ) : (
            <p className="text-muted-foreground">You do not currently own any properties.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
