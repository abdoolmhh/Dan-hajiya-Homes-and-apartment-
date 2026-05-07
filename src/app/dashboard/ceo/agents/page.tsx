import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import AgentList from "@/components/dashboard/ceo/AgentList";

export default function CeoAgentsPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Agent Performance & Status</CardTitle>
          <CardDescription>Detailed list of all agents, their status, and performance metrics.</CardDescription>
        </CardHeader>
        <CardContent>
           {/* Render the AgentList component */}
           <AgentList />
        </CardContent>
      </Card>
       {/* Add Agent search/filter controls if needed */}
       {/* <Card>
           <CardHeader><CardTitle>Filters</CardTitle></CardHeader>
           <CardContent>...</CardContent>
       </Card> */}
    </div>
  );
}
