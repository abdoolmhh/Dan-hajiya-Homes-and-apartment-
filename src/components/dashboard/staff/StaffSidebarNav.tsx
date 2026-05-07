'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faTachometerAlt,
  faTasks,
  faUsers,
  faCalendarCheck,
  faFileAlt,
  faChartLine,
  faUser,
  faCog,
  faWarehouse, // Added icon for properties
} from '@fortawesome/free-solid-svg-icons';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';


interface StaffSidebarNavProps {
  isCollapsed: boolean;
  // You might add a role prop here if staff have different permissions ('Agent', 'Support', etc.)
}

interface NavItem {
    href: string;
    label: string;
    icon: IconDefinition;
}

// Staff/Agent Navigation Items
const staffNavItems: NavItem[] = [
  { href: '/dashboard/staff', label: 'Overview', icon: faTachometerAlt },
  { href: '/dashboard/staff/tasks', label: 'My Tasks', icon: faTasks },
  { href: '/dashboard/staff/clients', label: 'My Clients', icon: faUsers },
  { href: '/dashboard/staff/properties', label: 'Properties', icon: faWarehouse }, // Added Properties link for agents
  { href: '/dashboard/staff/tours', label: 'Tours & Bookings', icon: faCalendarCheck },
  { href: '/dashboard/staff/documents', label: 'Documents', icon: faFileAlt },
  { href: '/dashboard/staff/performance', label: 'Performance', icon: faChartLine },
];

// Optional common links
const commonLinks: NavItem[] = [
    { href: '/dashboard/profile', label: 'Profile', icon: faUser },
    { href: '/dashboard/settings', label: 'Settings', icon: faCog },
]

export default function StaffSidebarNav({ isCollapsed }: StaffSidebarNavProps) {
  const pathname = usePathname();

  const renderLink = (item: NavItem) => {
     const isActive = pathname === item.href || (item.href !== '/dashboard/staff' && !item.href.includes('/profile') && !item.href.includes('/settings') && pathname.startsWith(item.href));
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
      {staffNavItems.map(renderLink)}
      {/* Optional Common Links Section */}
      <li className="pt-4 mt-4 border-t border-sidebar-border">
           {!isCollapsed ? <span className="px-3 text-xs font-semibold uppercase text-muted-foreground">Account</span> : <hr className="mx-2"/>}
       </li>
      {commonLinks.map(renderLink)}
    </ul>
  );
}
