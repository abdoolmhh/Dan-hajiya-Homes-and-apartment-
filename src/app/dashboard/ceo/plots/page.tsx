import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import PlotsOverview from "@/components/dashboard/ceo/PlotsOverview";
import Project3DMap from "@/components/dashboard/ceo/Project3DMap";

export default function CeoPlotsPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Plots Map & 3D View</CardTitle>
          <CardDescription>Interactive map and 3D visualization of the Dan Mama City project.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-[600px]">
          {/* Plot Map Component */}
           <div className="border rounded-md overflow-hidden h-[600px]">
              <PlotsOverview />
           </div>
           {/* 3D View Component */}
           <div className="border rounded-md overflow-hidden h-[600px]">
              <Project3DMap />
           </div>
        </CardContent>
      </Card>
    </div>
  );
}
