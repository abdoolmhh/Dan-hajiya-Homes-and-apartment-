
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faTachometerAlt, // Overview
  faHardHat,        // My Projects
  faSearchLocation, // Site Inspections
  faFilePdf,        // Technical Documents
  faTasks,          // Tasks
  faUser,           // Profile
  faCog,            // Settings
} from '@fortawesome/free-solid-svg-icons';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface NavItem {
    href: string;
    label: string;
    icon: IconDefinition;
}

interface EngineerSidebarNavProps {
  isCollapsed: boolean;
}

const engineerNavItems: NavItem[] = [
  { href: '/dashboard/engineer', label: 'Overview', icon: faTachometerAlt },
  { href: '/dashboard/engineer/projects', label: 'My Projects', icon: faHardHat },
  { href: '/dashboard/engineer/inspections', label: 'Site Inspections', icon: faSearchLocation },
  { href: '/dashboard/engineer/documents', label: 'Tech Documents', icon: faFilePdf },
  { href: '/dashboard/engineer/tasks', label: 'My Tasks', icon: faTasks },
];

const commonLinks: NavItem[] = [
    { href: '/dashboard/profile', label: 'Profile', icon: faUser },
    { href: '/dashboard/settings', label: 'Settings', icon: faCog },
];

export default function EngineerSidebarNav({ isCollapsed }: EngineerSidebarNavProps) {
  const pathname = usePathname();

  const renderLink = (item: NavItem) => {
     const isActive = pathname === item.href || (item.href !== '/dashboard/engineer' && !item.href.includes('/profile') && !item.href.includes('/settings') && pathname.startsWith(item.href));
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
      {engineerNavItems.map(renderLink)}
      <li className="pt-4 mt-4 border-t border-sidebar-border">
           {!isCollapsed ? <span className="px-3 text-xs font-semibold uppercase text-muted-foreground">Account</span> : <hr className="mx-2"/>}
       </li>
      {commonLinks.map(renderLink)}
    </ul>
  );
}
