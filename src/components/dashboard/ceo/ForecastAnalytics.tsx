import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { forecastMockData } from "@/lib/mock-data";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'; // Import FontAwesomeIcon
import { faArrowTrendUp, faLightbulb } from '@fortawesome/free-solid-svg-icons'; // Import desired FA icons

export default function ForecastAnalytics() {
  const { nextMonthRevenue, demandIncreasePercent, notes } = forecastMockData;

  return (
    <Card className="bg-primary/10 border-primary/30">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">AI-Driven Forecast</CardTitle>
         <FontAwesomeIcon icon={faLightbulb} className="h-4 w-4 text-primary" />
      </CardHeader>
      <CardContent>
        <div className="grid gap-2">
           <div className="flex items-baseline gap-2">
             <p className="text-lg font-semibold">Next Month Revenue:</p>
              <span className="text-xl font-bold">${nextMonthRevenue.toLocaleString()}</span>
           </div>
           <div className="flex items-center gap-2 text-sm text-muted-foreground">
               <FontAwesomeIcon icon={faArrowTrendUp} className="h-4 w-4 text-green-500" />
             <span>Expected Demand Increase: +{demandIncreasePercent}%</span>
           </div>
           <p className="text-xs text-muted-foreground italic mt-1">{notes}</p>
        </div>
         {/* Option to add a simple chart visualization if needed */}
         {/* <div className="h-20 mt-4 bg-muted/50 rounded flex items-center justify-center text-xs text-muted-foreground">
             [ Forecast Trend Chart Placeholder ]
         </div> */}
      </CardContent>
    </Card>
  );
}
