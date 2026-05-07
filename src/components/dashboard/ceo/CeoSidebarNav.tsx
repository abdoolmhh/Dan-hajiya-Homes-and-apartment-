
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faTachometerAlt, // Overview
  faChartLine, // Revenue
  faMapMarkedAlt, // Plots Map
  faUsers, // Agents
  faCalendarAlt, // Tour Bookings
  faBell, // Alerts
  faCog, // Settings
  faUser, // Profile
  faBriefcase, // Projects (using briefcase as a general project icon)
  faClipboardUser, // Attendance
} from '@fortawesome/free-solid-svg-icons';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface NavItem {
    href: string;
    label: string;
    icon: IconDefinition;
}

interface CeoSidebarNavProps {
  isCollapsed: boolean;
}

// CEO Navigation Items
const ceoNavItems: NavItem[] = [
  { href: '/dashboard/ceo', label: 'Overview', icon: faTachometerAlt },
  { href: '/dashboard/ceo/revenue', label: 'Revenue Analytics', icon: faChartLine },
  { href: '/dashboard/ceo/plots', label: 'Estate & Plots Map', icon: faMapMarkedAlt },
  { href: '/dashboard/ceo/projects', label: 'Projects Status', icon: faBriefcase },
  { href: '/dashboard/ceo/agents', label: 'Agent Performance', icon: faUsers },
  { href: '/dashboard/ceo/bookings', label: 'Tour Bookings', icon: faCalendarAlt },
  { href: '/dashboard/ceo/attendance', label: 'Staff Attendance', icon: faClipboardUser },
  { href: '/dashboard/ceo/alerts', label: 'Real-Time Alerts', icon: faBell },
];

// Common Links
const commonNavItems: NavItem[] = [
   { href: '/dashboard/profile', label: 'My Profile', icon: faUser },
   { href: '/dashboard/settings', label: 'Settings', icon: faCog },
];

export default function CeoSidebarNav({ isCollapsed }: CeoSidebarNavProps) {
  const pathname = usePathname();

  const renderLink = (item: NavItem) => {
     const isActive = pathname === item.href || (item.href !== '/dashboard/ceo' && !item.href.includes('/profile') && !item.href.includes('/settings') && pathname.startsWith(item.href + '/'));
     const commonActive = (item.href.includes('/profile') && pathname.startsWith('/dashboard/profile')) || (item.href.includes('/settings') && pathname.startsWith('/dashboard/settings'));

     const linkContent = (
        <>
         <FontAwesomeIcon icon={item.icon} className={cn("h-4 w-4 shrink-0", isCollapsed ? "mx-auto h-5 w-5" : "group-hover:scale-110 transition-transform duration-200")} />
         {!isCollapsed && <span className="ml-2.5 whitespace-nowrap text-sm">{item.label}</span>}
        </>
     );

     return (
        <li key={item.href}>
          <TooltipProvider delayDuration={isCollapsed ? 0 : 300}>
            <Tooltip>
              <TooltipTrigger asChild>
                 <Link
                   href={item.href}
                   className={cn(
                     'group flex items-center rounded-md px-3 py-2.5 text-sidebar-foreground transition-all duration-200 ease-in-out hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                     (isActive || commonActive) ? 'bg-sidebar-primary text-sidebar-primary-foreground font-semibold shadow-sm hover:bg-sidebar-primary/90 hover:text-sidebar-primary-foreground' : 'hover:bg-accent/50',
                     isCollapsed && 'justify-center py-3'
                   )}
                   aria-current={(isActive || commonActive) ? 'page' : undefined}
                 >
                   {linkContent}
                 </Link>
              </TooltipTrigger>
               {isCollapsed && (
                 <TooltipContent side="right" className="bg-popover text-popover-foreground border-border shadow-lg px-2 py-1 text-xs rounded-md">
                   {item.label}
                 </TooltipContent>
               )}
            </Tooltip>
          </TooltipProvider>
        </li>
     );
  };

  return (
    <ul className="space-y-1 p-2"> {/* Reduced space-y and padding */}
      {ceoNavItems.map(renderLink)}
      {/* Common Links */}
       <li className="pt-2.5 mt-2.5 border-t border-sidebar-border/50"> {/* Reduced pt/mt */}
            {!isCollapsed ? <span className="px-3 text-xs font-medium uppercase text-muted-foreground/80 tracking-wider">Account</span> : <hr className="mx-2 border-sidebar-border/30"/>}
       </li>
      {commonNavItems.map(renderLink)}
    </ul>
  );
}
