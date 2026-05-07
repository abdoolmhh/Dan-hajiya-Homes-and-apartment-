
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrophy, faArrowUp } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { Button } from "@/components/ui/button";

// Mock data - replace with actual fetching for the logged-in staff
const performanceData = {
    monthlySales: 4800000,
    monthlyTarget: 5000000,
    rank: 3,
    leaderboard: [
        { rank: 1, name: 'Clara Lee', sales: 5500000 },
        { rank: 2, name: 'Bob Johnson', sales: 5100000 },
        { rank: 3, name: 'Amina Agent', sales: 4800000 }, // Current User
        { rank: 4, name: 'David Kim', sales: 4500000 },
        { rank: 5, name: 'Sarah Chen', sales: 4200000 },
    ],
};

export default function PerformanceTrackerPreview() {
    const salesProgress = (performanceData.monthlySales / performanceData.monthlyTarget) * 100;

    return (
        <Card>
            <CardHeader>
                <CardTitle>Performance Snapshot</CardTitle>
                <CardDescription>Your current sales progress and ranking.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {/* Monthly Sales Progress */}
                <div>
                    <Label className="text-sm font-medium">Monthly Sales Target</Label>
                    <Progress value={salesProgress} className="mt-1 h-2" />
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                        <span>₦{performanceData.monthlySales.toLocaleString()}</span>
                        <span>₦{performanceData.monthlyTarget.toLocaleString()}</span>
                    </div>
                </div>

                {/* Leaderboard Preview */}
                <div>
                    <h4 className="font-medium text-sm mb-2 flex items-center gap-1">
                        <FontAwesomeIcon icon={faTrophy} className="text-yellow-500"/> Leaderboard (Top 5)
                    </h4>
                    <ul className="space-y-1">
                        {performanceData.leaderboard.map(entry => (
                             <li key={entry.rank} className={`text-xs flex justify-between p-1 rounded ${entry.name === 'Amina Agent' ? 'bg-primary/10 font-semibold' : ''}`}>
                               <span>{entry.rank}. {entry.name}</span>
                               <span className="text-muted-foreground">₦{entry.sales.toLocaleString()}</span>
                           </li>
                        ))}
                    </ul>
                </div>
                 <div className="mt-4 text-right">
                     <Link href="/dashboard/staff/performance">
                         <Button variant="link" size="sm">View Full Report</Button>
                     </Link>
                 </div>
            </CardContent>
        </Card>
    );
}

// Assuming Label component exists or import it if necessary
const Label = ({ children, ...props }: React.LabelHTMLAttributes<HTMLLabelElement>) => (
    <label {...props}>{children}</label>
);

