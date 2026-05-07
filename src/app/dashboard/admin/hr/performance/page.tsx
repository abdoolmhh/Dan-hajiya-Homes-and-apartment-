
'use client'; // Required for progress bar interaction/state

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrophy, faChartLine, faUserCheck } from '@fortawesome/free-solid-svg-icons';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress"; // Import Progress
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// Mock Performance Data
const mockPerformance = [
  { id: 'emp_1', name: 'Alice Agent', avatar: 'https://picsum.photos/seed/alice/100', kpiScore: 85, salesTargetProgress: 90, clientSatisfaction: 95 },
  { id: 'emp_2', name: 'Bob Builder', avatar: 'https://picsum.photos/seed/bob/100', kpiScore: 70, salesTargetProgress: 60, clientSatisfaction: 80 },
  { id: 'emp_4', name: 'Diana Developer', avatar: 'https://picsum.photos/seed/diana/100', kpiScore: 92, salesTargetProgress: null, clientSatisfaction: 98 }, // Non-sales role example
  { id: 'emp_5', name: 'Laura Legal', avatar: 'https://picsum.photos/seed/laura/100', kpiScore: 88, salesTargetProgress: null, clientSatisfaction: 90 },
];

// Simple 3D Tower effect using CSS perspective (can be enhanced)
const PerformanceTower = ({ value, label }: { value: number | null, label: string }) => {
  if (value === null) return <div className="text-xs text-center text-muted-foreground">-</div>;

  const heightPercentage = Math.max(10, Math.min(100, value)); // Ensure height is between 10% and 100%
  const colorClass = value >= 80 ? 'bg-green-500' : value >= 50 ? 'bg-yellow-500' : 'bg-red-500';

  return (
    <div className="flex flex-col items-center space-y-1 w-16 mx-auto group" title={`${label}: ${value}%`}>
      <div className="w-8 h-24 bg-muted rounded-t-sm flex items-end perspective" style={{ perspective: '100px' }}>
        <div
          className={`w-full rounded-t-sm transform transition-all duration-500 ease-out ${colorClass} group-hover:scale-y-105`}
          style={{ height: `${heightPercentage}%`, transformOrigin: 'bottom', transform: 'translateZ(10px)' }}
          title={`${value}%`}
        ></div>
      </div>
      <span className="text-xs font-medium">{label}</span>
       <span className="text-xs text-muted-foreground">{value}%</span>
    </div>
  );
};

export default function PerformanceReviewsPage() {
  // Add state for filtering, sorting, review periods

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Performance Reviews</CardTitle>
            <CardDescription>Monitor staff performance and conduct reviews.</CardDescription>
          </div>
          <div className="flex items-center gap-2">
             <Select defaultValue="monthly">
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Select Period" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="quarterly">Quarterly</SelectItem>
                    <SelectItem value="yearly">Yearly</SelectItem>
                </SelectContent>
            </Select>
             {/* Add Review Button/Dialog */}
             <Button><FontAwesomeIcon icon={faUserCheck} className="mr-2 h-4 w-4"/> Start Review (Mock)</Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {mockPerformance.map((employee) => (
              <Card key={employee.id} className="relative overflow-hidden">
                 {/* Optional: Add a subtle rank badge */}
                 {/* <Badge className="absolute top-2 right-2 bg-amber-500 text-white">Rank #X</Badge> */}
                 <CardHeader className="flex items-center text-center space-y-2 pb-2">
                    <Avatar className="h-16 w-16">
                      <AvatarImage src={employee.avatar} alt={employee.name} />
                      <AvatarFallback>{employee.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <CardTitle className="text-lg">{employee.name}</CardTitle>
                 </CardHeader>
                 <CardContent className="flex justify-around items-end pt-4 pb-6 min-h-[180px]">
                    {/* Isometric Performance Towers */}
                     <PerformanceTower value={employee.kpiScore} label="KPIs" />
                     <PerformanceTower value={employee.salesTargetProgress} label="Sales" />
                     <PerformanceTower value={employee.clientSatisfaction} label="CSAT" />
                 </CardContent>
                 <CardContent className="pt-0 pb-4 text-center">
                     <Button variant="link" size="sm">View Full Report</Button>
                 </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
