import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import RevenueAnalytics from "@/components/dashboard/ceo/RevenueAnalytics";
import ChartWrapper from "@/components/dashboard/ceo/ChartWrapper"; // Import ChartWrapper

export default function CeoRevenuePage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Revenue Analytics</CardTitle>
          <CardDescription>Detailed breakdown of revenue streams and trends over the year.</CardDescription>
        </CardHeader>
        <CardContent>
           {/* Use the imported ChartWrapper component */}
           <ChartWrapper height="h-[500px]"> {/* Adjust height as needed */}
              <RevenueAnalytics />
           </ChartWrapper>
           {/* Add table or further breakdown if needed */}
           {/* <RevenueTable /> */}
        </CardContent>
      </Card>
    </div>
  );
}
