
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  // IT Icons
  faHeadset, faServer,
  // Legal Icons
  faFileContract, faGavel,
  // Marketing Icons
  faBullhorn, // Campaigns / Landing Pages
  faFileLines, // Form Builder/Editor
  faInbox, // Lead Inbox
  faPaperPlane, // Send Campaign
  faTags, // Segments
  // Common Icons
  faCog, faUser, faTachometerAlt, faProjectDiagram,
} from '@fortawesome/free-solid-svg-icons';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';


interface NavItem {
    href: string;
    label: string;
    icon: IconDefinition;
}

interface DepartmentSidebarNavProps {
  department: string; // 'it', 'legal', 'marketing'
  isCollapsed: boolean;
}

// Define navigation items per department
const departmentNavItems: Record<string, NavItem[]> = {
  it: [
    { href: '/dashboard/it', label: 'IT Overview', icon: faTachometerAlt },
    { href: '/dashboard/it/tickets', label: 'Support Tickets', icon: faHeadset },
    { href: '/dashboard/it/system-health', label: 'System Health', icon: faServer },
    { href: '/dashboard/it/projects', label: 'Projects & Tasks', icon: faProjectDiagram },
  ],
  legal: [
     { href: '/dashboard/legal', label: 'Legal Overview', icon: faTachometerAlt },
    { href: '/dashboard/legal/documents', label: 'Document Templates', icon: faFileContract },
    { href: '/dashboard/legal/cases', label: 'Case Tracker', icon: faGavel },
    { href: '/dashboard/legal/projects', label: 'Projects & Tasks', icon: faProjectDiagram },
  ],
  marketing: [
     { href: '/dashboard/marketing', label: 'Marketing Overview', icon: faTachometerAlt },
     { href: '/dashboard/marketing/landing-pages', label: 'Landing Pages', icon: faBullhorn },
     { href: '/dashboard/marketing/form-builder', label: 'Form Editor', icon: faFileLines },
     { href: '/dashboard/marketing/segments', label: 'Segments', icon: faTags },
     { href: '/dashboard/marketing/leads', label: 'Lead Inbox', icon: faInbox },
     { href: '/dashboard/marketing/send-campaign', label: 'Send Email Campaign', icon: faPaperPlane },
  ],
};

// Optional common links
const commonLinks: NavItem[] = [
    { href: '/dashboard/profile', label: 'Profile', icon: faUser },
    { href: '/dashboard/settings', label: 'Settings', icon: faCog },
]

export default function DepartmentSidebarNav({ department, isCollapsed }: DepartmentSidebarNavProps) {
  const pathname = usePathname();
  const navItems = departmentNavItems[department] || []; // Get items for the current department

  const renderLink = (item: NavItem) => {
     const isActive = pathname === item.href || (item.href !== `/dashboard/${department}` && !item.href.includes('/profile') && !item.href.includes('/settings') && pathname.startsWith(item.href));
     const commonActive = (item.href.includes('/profile') && pathname.startsWith('/dashboard/profile')) || (item.href.includes('/settings') && pathname.startsWith('/dashboard/settings'));

     const linkContent = (
        <>
         <FontAwesomeIcon icon={item.icon} className={cn("h-5 w-5 shrink-0", isCollapsed && "mx-auto")} />
         {!isCollapsed && <span className="ml-3 whitespace-nowrap">{item.label}</span>}
        </>
     );

     return (
        <li key={item.href}>
          <TooltipProvider delayDuration={100}>
            <Tooltip>
              <TooltipTrigger asChild>
                 <Link
                   href={item.href}
                   className={cn(
                     'flex items-center gap-3 rounded-lg px-3 py-2 text-sidebar-foreground transition-all hover:text-primary hover:bg-sidebar-accent',
                     (isActive || commonActive) && 'bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90 hover:text-sidebar-primary-foreground',
                     isCollapsed && 'justify-center'
                   )}
                   aria-current={(isActive || commonActive) ? 'page' : undefined}
                 >
                   {linkContent}
                 </Link>
              </TooltipTrigger>
               {isCollapsed && (
                 <TooltipContent side="right" className="bg-sidebar-background text-sidebar-foreground border-sidebar-border">
                   {item.label}
                 </TooltipContent>
               )}
            </Tooltip>
          </TooltipProvider>
        </li>
     );
  };

  return (
    <ul className="space-y-1">
       {/* Department Specific Links */}
      {navItems.map(renderLink)}
       {/* Common Links (Optional) */}
      <li className="pt-4 mt-4 border-t border-sidebar-border">
            {!isCollapsed ? <span className="px-3 text-xs font-semibold uppercase text-muted-foreground">Account</span> : <hr className="mx-2"/>}
       </li>
        {commonLinks.map(renderLink)}
    </ul>
  );
}
