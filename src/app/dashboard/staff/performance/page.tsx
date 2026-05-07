'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrophy, faBullseye, faChartLine, faStar } from "@fortawesome/free-solid-svg-icons";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// Mock data - replace with actual fetching for the logged-in staff and period
const performanceData = {
    monthlySales: 4800000,
    monthlyTarget: 5000000,
    quarterlySales: 13500000,
    quarterlyTarget: 15000000,
    rank: 3,
    dealsClosed: 8,
    avgDealValue: 600000,
    conversionRate: 25, // percentage
    leaderboard: [
        { rank: 1, name: 'Clara Lee', avatar: 'https://picsum.photos/seed/clara/100', sales: 5500000, deals: 10 },
        { rank: 2, name: 'Bob Johnson', avatar: 'https://picsum.photos/seed/bob/100', sales: 5100000, deals: 9 },
        { rank: 3, name: 'Amina Agent', avatar: 'https://picsum.photos/seed/amina/100', sales: 4800000, deals: 8 }, // Current User
        { rank: 4, name: 'David Kim', avatar: 'https://picsum.photos/seed/david/100', sales: 4500000, deals: 7 },
        { rank: 5, name: 'Sarah Chen', avatar: 'https://picsum.photos/seed/sarah/100', sales: 4200000, deals: 7 },
        { rank: 6, name: 'Mike Ross', avatar: 'https://picsum.photos/seed/mike/100', sales: 4100000, deals: 6 },
    ],
};

// Current User identifier (replace with actual user data)
const currentUserName = 'Amina Agent';

export default function StaffPerformancePage() {
    const salesProgress = (performanceData.monthlySales / performanceData.monthlyTarget) * 100;
    const quarterlyProgress = (performanceData.quarterlySales / performanceData.quarterlyTarget) * 100;

    return (
        <div className="space-y-6">
            <Card>
                 <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                     <div>
                        <CardTitle>Performance Dashboard</CardTitle>
                        <CardDescription>Track your sales achievements and key metrics.</CardDescription>
                     </div>
                      <Select defaultValue="monthly">
                        <SelectTrigger className="w-full sm:w-[180px]">
                            <SelectValue placeholder="Select Period" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="daily">Daily</SelectItem>
                            <SelectItem value="weekly">Weekly</SelectItem>
                            <SelectItem value="monthly">Monthly</SelectItem>
                            <SelectItem value="quarterly">Quarterly</SelectItem>
                            <SelectItem value="yearly">Yearly</SelectItem>
                        </SelectContent>
                    </Select>
                 </CardHeader>
            </Card>

             {/* Key Metrics Grid */}
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                 <Card>
                     <CardHeader className="pb-2">
                         <CardDescription className="flex items-center gap-1"><FontAwesomeIcon icon={faBullseye} /> Monthly Target</CardDescription>
                         <CardTitle className="text-2xl">₦{performanceData.monthlySales.toLocaleString()} / <span className="text-lg text-muted-foreground">₦{performanceData.monthlyTarget.toLocaleString()}</span></CardTitle>
                     </CardHeader>
                     <CardContent>
                         <Progress value={salesProgress} className="h-2" />
                         <p className="text-xs text-muted-foreground mt-1">{salesProgress.toFixed(1)}% achieved</p>
                     </CardContent>
                 </Card>
                 <Card>
                    <CardHeader className="pb-2">
                         <CardDescription className="flex items-center gap-1"><FontAwesomeIcon icon={faStar} /> Deals Closed (Month)</CardDescription>
                         <CardTitle className="text-3xl">{performanceData.dealsClosed}</CardTitle>
                    </CardHeader>
                    <CardContent>
                         <p className="text-xs text-muted-foreground">Avg. Value: ₦{performanceData.avgDealValue.toLocaleString()}</p>
                     </CardContent>
                 </Card>
                 <Card>
                    <CardHeader className="pb-2">
                         <CardDescription className="flex items-center gap-1"><FontAwesomeIcon icon={faChartLine} /> Conversion Rate</CardDescription>
                         <CardTitle className="text-3xl">{performanceData.conversionRate}%</CardTitle>
                    </CardHeader>
                    <CardContent>
                         <p className="text-xs text-muted-foreground">Lead to Sale</p>
                     </CardContent>
                 </Card>
                 <Card className="bg-primary/10 border-primary/20">
                    <CardHeader className="pb-2">
                         <CardDescription className="flex items-center gap-1"><FontAwesomeIcon icon={faTrophy} className="text-primary"/> Current Rank</CardDescription>
                         <CardTitle className="text-3xl">#{performanceData.rank}</CardTitle>
                    </CardHeader>
                    <CardContent>
                         <p className="text-xs text-muted-foreground">Monthly Leaderboard</p>
                     </CardContent>
                 </Card>
             </div>


             {/* Leaderboard */}
             <Card>
                 <CardHeader>
                     <CardTitle className="flex items-center gap-2"><FontAwesomeIcon icon={faTrophy} className="text-yellow-500"/> Sales Leaderboard (Monthly)</CardTitle>
                     <CardDescription>Ranking based on total sales value this month.</CardDescription>
                 </CardHeader>
                 <CardContent>
                     <Table>
                         <TableHeader>
                             <TableRow>
                                 <TableHead className="w-[50px]">Rank</TableHead>
                                 <TableHead>Agent</TableHead>
                                 <TableHead>Deals Closed</TableHead>
                                 <TableHead className="text-right">Total Sales</TableHead>
                             </TableRow>
                         </TableHeader>
                         <TableBody>
                             {performanceData.leaderboard.map((agent) => (
                                 <TableRow key={agent.rank} className={agent.name === currentUserName ? 'bg-muted/50' : ''}>
                                     <TableCell className="font-bold text-lg">{agent.rank}</TableCell>
                                     <TableCell>
                                         <div className="flex items-center gap-3">
                                             <Avatar className="h-9 w-9">
                                                 <AvatarImage src={agent.avatar} alt={agent.name} />
                                                 <AvatarFallback>{agent.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                                             </Avatar>
                                             <span className="font-medium">{agent.name} {agent.name === currentUserName && "(You)"}</span>
                                         </div>
                                     </TableCell>
                                     <TableCell>{agent.deals}</TableCell>
                                     <TableCell className="text-right font-semibold">₦{agent.sales.toLocaleString()}</TableCell>
                                 </TableRow>
                             ))}
                         </TableBody>
                     </Table>
                 </CardContent>
             </Card>

              {/* Add more sections if needed: Historical Performance Charts, Commission Tracking etc. */}
        </div>
    );
}
