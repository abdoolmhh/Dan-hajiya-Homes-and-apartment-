
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  // IT Icons
  faHeadset, faServer,
  // Legal Icons
  faFileContract, faGavel,
  // Marketing Icons
  faUsers, faEnvelopeOpenText, faChartLine, faVial, faTasks, faArrowRight
} from '@fortawesome/free-solid-svg-icons';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';


interface NavItem {
    href: string;
    label: string;
    icon: IconDefinition;
    description: string; // Add description for the cards
}

// Define navigation items per department (similar to sidebar nav)
const departmentNavItems: Record<string, NavItem[]> = {
  it: [
    { href: '/dashboard/it/tickets', label: 'Support Tickets', icon: faHeadset, description: "Track and resolve IT support issues." },
    { href: '/dashboard/it/system-health', label: 'System Health', icon: faServer, description: "Monitor server uptime and performance." },
  ],
  legal: [
    { href: '/dashboard/legal/documents', label: 'Document Templates', icon: faFileContract, description: "Manage standard legal documents." },
    { href: '/dashboard/legal/cases', label: 'Case Tracker', icon: faGavel, description: "Monitor ongoing legal matters." },
  ],
  marketing: [
    { href: '/dashboard/marketing/segmentation', label: 'Client Segmentation', icon: faUsers, description: "Group clients for targeted campaigns." },
    { href: '/dashboard/marketing/campaigns', label: 'Email Campaigns', icon: faEnvelopeOpenText, description: "Manage and track email marketing." },
    { href: '/dashboard/marketing/ab-testing', label: 'A/B Testing', icon: faVial, description: "Optimize email performance." },
    { href: '/dashboard/marketing/analytics', label: 'Campaign Analytics', icon: faChartLine, description: "View overall campaign performance." },
     { href: '/dashboard/marketing/automation', label: 'Marketing Automation', icon: faTasks, description: "Create automated workflows." },
  ],
};

interface DepartmentPageProps {
    params: { department: string };
}

export default function DepartmentPage({ params }: DepartmentPageProps) {
  const department = params.department;
  const navItems = departmentNavItems[department] || [];
  const departmentName = department.charAt(0).toUpperCase() + department.slice(1); // Capitalize

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>{departmentName} Department Dashboard</CardTitle>
          <CardDescription>Overview and access to {departmentName} tools.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Welcome! Select a module below to manage {departmentName}-specific tasks.</p>
        </CardContent>
      </Card>

      {/* Responsive Grid */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {navItems.map((module, index) => (
          <Card key={index} className="flex flex-col justify-between">
            <CardHeader>
               <div className="flex items-center justify-between mb-2">
                 <CardTitle className="text-lg">{module.label}</CardTitle>
                  <FontAwesomeIcon icon={module.icon} className="h-6 w-6 text-primary" />
               </div>
              <CardDescription>{module.description}</CardDescription>
            </CardHeader>
            <CardContent className="mt-auto">
              <Link href={module.href} passHref>
                <Button variant="outline" className="w-full">
                  Go to {module.label.split(' ')[0]} <FontAwesomeIcon icon={faArrowRight} className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

// This page acts as a dynamic landing page for each department.
// It reuses the navigation definitions to create overview cards.
