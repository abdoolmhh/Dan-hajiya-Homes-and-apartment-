
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faTachometerAlt,
  faUsersCog,
  faFileAlt,
  faTasks,
  faBriefcase,
  faUserTie,
  faCog,
  faUser,
  faWarehouse, 
  faProjectDiagram,
  faSearchLocation,
  faEnvelopeOpenText, // Added for Inquiries
  faFileInvoiceDollar // Added for Transactions
} from '@fortawesome/free-solid-svg-icons';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface NavItem {
    href: string;
    label: string;
    icon: IconDefinition;
}

interface AdminSidebarNavProps {
  isCollapsed: boolean;
}

// Admin Navigation Items using Font Awesome
const adminNavItems: NavItem[] = [
  { href: '/dashboard/admin', label: 'Admin Overview', icon: faTachometerAlt },
  { href: '/dashboard/admin/users', label: 'User Management', icon: faUsersCog },
  { href: '/dashboard/admin/properties', label: 'Properties', icon: faWarehouse }, 
  { href: '/dashboard/admin/projects', label: 'Projects', icon: faProjectDiagram },
  { href: '/dashboard/admin/site-inspections', label: 'Site Inspections', icon: faSearchLocation },
  { href: '/dashboard/admin/transactions', label: 'Transactions', icon: faFileInvoiceDollar },
  { href: '/dashboard/admin/inquiries', label: 'Inquiries', icon: faEnvelopeOpenText },
  { href: '/dashboard/admin/content', label: 'Content', icon: faFileAlt },
  { href: '/dashboard/admin/tasks', label: 'Tasks', icon: faTasks },
  { href: '/dashboard/admin/bookings', label: 'Bookings', icon: faBriefcase },
  { href: '/dashboard/admin/hr', label: 'HR Management', icon: faUserTie },
];

// Common Links
const commonNavItems: NavItem[] = [
   { href: '/dashboard/profile', label: 'Profile', icon: faUser },
   { href: '/dashboard/settings', label: 'Settings', icon: faCog },
];

export default function AdminSidebarNav({ isCollapsed }: AdminSidebarNavProps) {
  const pathname = usePathname();

  const renderLink = (item: NavItem) => {
     const isActive = pathname === item.href || (item.href !== '/dashboard/admin' && !item.href.includes('/profile') && !item.href.includes('/settings') && pathname.startsWith(item.href + '/'));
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
      {adminNavItems.map(renderLink)}
      {/* Common Links */}
       <li className="pt-4 mt-4 border-t border-sidebar-border">
            {!isCollapsed ? <span className="px-3 text-xs font-semibold uppercase text-muted-foreground">Account</span> : <hr className="mx-2"/>}
       </li>
      {commonNavItems.map(renderLink)}
    </ul>
  );
}
