
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFileContract, faGavel, faProjectDiagram, faArrowRight
} from '@fortawesome/free-solid-svg-icons';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';


interface NavItem {
    href: string;
    label: string;
    icon: IconDefinition;
    description: string;
}

const legalNavItems: NavItem[] = [
    { href: '/dashboard/legal/documents', label: 'Document Templates', icon: faFileContract, description: "Manage standard legal documents." },
    { href: '/dashboard/legal/cases', label: 'Case Tracker', icon: faGavel, description: "Monitor ongoing legal matters." },
    { href: '/dashboard/legal/projects', label: 'Projects & Tasks', icon: faProjectDiagram, description: "Oversee legal projects and associated tasks." },
];

interface DepartmentPageProps {
    params: { department: string };
}

export default function DepartmentPage({ params }: DepartmentPageProps) {
  const department = params.department; // Should be 'legal'
  const navItems = legalNavItems;
  const departmentName = "Legal";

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
