

import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUsers, faBookOpen, faChartLine, faArrowRight, faMoneyCheckDollar, faClipboardUser } from '@fortawesome/free-solid-svg-icons'; // Added faClipboardUser

const hrModules = [
  { title: "Employee Management", description: "View profiles, track attendance, and manage basic info.", icon: faUsers, link: "/dashboard/admin/hr/employees" },
  { title: "Attendance Management", description: "View and manage staff attendance records.", icon: faClipboardUser, link: "/dashboard/admin/hr/attendance" },
  { title: "Training Modules", description: "Upload and manage training courses for staff.", icon: faBookOpen, link: "/dashboard/admin/hr/training" },
  { title: "Performance Reviews", description: "Monitor and review staff performance.", icon: faChartLine, link: "/dashboard/admin/hr/performance" },
  { title: "Payroll", description: "Manage monthly salary payments and view history.", icon: faMoneyCheckDollar, link: "/dashboard/admin/hr/payroll" },
];

export default function HRManagementPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>HR Management Dashboard</CardTitle>
          <CardDescription>Overview and access to Human Resources tools.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Select a module below to manage HR-related tasks like employee data, training, performance, and payroll.</p>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3"> {/* Adjusted grid for 5 items */}
        {hrModules.map((module, index) => (
          <Card key={index} className="flex flex-col justify-between">
            <CardHeader>
               <div className="flex items-center justify-between mb-2">
                 <CardTitle className="text-lg">{module.title}</CardTitle>
                  <FontAwesomeIcon icon={module.icon} className="h-6 w-6 text-primary" />
               </div>
              <CardDescription>{module.description}</CardDescription>
            </CardHeader>
            <CardContent className="mt-auto">
              <Link href={module.link} passHref>
                <Button variant="outline" className="w-full">
                  Go to {module.title.split(' ')[0]} <FontAwesomeIcon icon={faArrowRight} className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
