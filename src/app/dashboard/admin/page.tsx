

import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUsersCog, faFileAlt, faTasks, faBriefcase, faArrowRight, faUserTie, faWarehouse } from '@fortawesome/free-solid-svg-icons'; // Added faWarehouse

const adminModules = [
  { title: "User Management", description: "Add, edit, and manage user roles.", icon: faUsersCog, link: "/dashboard/admin/users" },
  { title: "Properties", description: "Manage plots and houses.", icon: faWarehouse, link: "/dashboard/admin/properties" }, // Changed icon and link
  { title: "Content Management", description: "Manage blog posts and promotions.", icon: faFileAlt, link: "/dashboard/admin/content" },
  { title: "Task Management", description: "Assign and track team tasks.", icon: faTasks, link: "/dashboard/admin/tasks" },
  { title: "Orders & Bookings", description: "View and manage client bookings.", icon: faBriefcase, link: "/dashboard/admin/bookings" },
  { title: "HR Management", description: "Manage employees, training, and reviews.", icon: faUserTie, link: "/dashboard/admin/hr" },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Admin Dashboard Overview</CardTitle>
          <CardDescription>Quick access to administrative modules.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Welcome, Admin! Use the navigation on the left or the cards below to manage different aspects of EstateVision.</p>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {adminModules.map((module, index) => (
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
