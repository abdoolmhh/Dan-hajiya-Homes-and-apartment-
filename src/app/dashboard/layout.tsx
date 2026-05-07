
'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faTimes, faUsersGear, faGavel, faBullhorn, faBuilding, faHardHat } from '@fortawesome/free-solid-svg-icons';
import AdminSidebarNav from '@/components/dashboard/admin/AdminSidebarNav';
import CeoSidebarNav from '@/components/dashboard/ceo/CeoSidebarNav';
import ClientSidebarNav from '@/components/dashboard/client/client-sidebar-nav';
import StaffSidebarNav from '@/components/dashboard/staff/StaffSidebarNav';
import DepartmentSidebarNav from '@/components/dashboard/departments/department-sidebar-nav';
import EngineerSidebarNav from '@/components/dashboard/engineer/EngineerSidebarNav';
import UserProfileDropdown from '@/components/dashboard/user-profile-dropdown';
import { Toaster } from "@/components/ui/toaster";
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { usePathname } from 'next/navigation';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import DepartmentStaffList from '@/components/dashboard/departments/DepartmentStaffList';
import { Logo } from '@/components/shared/Logo';


interface DashboardLayoutProps {
  children: ReactNode;
}

const getDepartmentStaticInfo = (deptSlug: string) => {
    switch (deptSlug.toLowerCase()) {
        case 'it': return { name: "IT Department", icon: faUsersGear };
        case 'legal': return { name: "Legal Department", icon: faGavel };
        case 'marketing': return { name: "Marketing Department", icon: faBullhorn };
        default: return { name: "Department", icon: faBuilding };
    }
};


export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const pathname = usePathname();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const getPrimaryRoleAndData = (path: string): {
    role: 'ceo' | 'admin' | 'client' | 'staff' | 'department' | 'engineer' | 'other';
    data?: { slug?: string; name?: string; plotAddress?: string; userRole?: string; icon?: any; departmentName?: string };
  } => {
    const lowerPath = path.toLowerCase();

    if (lowerPath.startsWith('/dashboard/ceo')) return { role: 'ceo', data: { name: "CEO Dashboard" } };
    if (lowerPath.startsWith('/dashboard/admin')) return { role: 'admin', data: { name: "Admin Panel" } };
    if (lowerPath.startsWith('/dashboard/engineer')) return { role: 'engineer', data: { name: "Engineer Dashboard", userRole: "Site Engineer", icon: faHardHat } };

    const departmentPathMatch = lowerPath.match(/^\/dashboard\/(it|legal|marketing)(\/.*)?$/);
    if (departmentPathMatch) {
        const deptSlug = departmentPathMatch[1];
        const deptInfo = getDepartmentStaticInfo(deptSlug);
        return { role: 'department', data: { slug: deptSlug, departmentName: deptInfo.name, icon: deptInfo.icon } };
    }

    if (lowerPath.startsWith('/dashboard/staff')) return { role: 'staff', data: { name: "Amina Agent", userRole: "Sales Agent" } };

    if (
      lowerPath === '/dashboard' ||
      lowerPath.startsWith('/dashboard/properties') ||
      lowerPath.startsWith('/dashboard/explore-properties') ||
      lowerPath.startsWith('/dashboard/my-project-status') ||
      lowerPath.startsWith('/dashboard/book-tour') ||
      lowerPath.startsWith('/dashboard/maintenance') ||
      lowerPath.startsWith('/dashboard/amenities') ||
      lowerPath.startsWith('/dashboard/chat')
    ) {
      if (!departmentPathMatch && !lowerPath.startsWith('/dashboard/engineer')) {
        return { role: 'client', data: { name: "Charlie Client", plotAddress: "Plot A-12, Danhajiya Estate" } };
      }
    }
    return { role: 'other' };
  };


  const { role: userRole, data: roleData } = getPrimaryRoleAndData(pathname);

  const shouldShowSidebar = userRole !== 'other';

  const toggleSidebar = () => setIsSidebarCollapsed(!isSidebarCollapsed);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  let sidebarTitle = roleData?.name || "User Dashboard";
  let sidebarSubtitle = roleData?.plotAddress || roleData?.userRole || (userRole === 'department' ? "Department Portal" : "");
  let displayIcon = roleData?.icon || null;


  const renderSidebarNav = (collapsed: boolean) => {
    switch (userRole) {
      case 'admin': return <AdminSidebarNav isCollapsed={collapsed} />;
      case 'ceo': return <CeoSidebarNav isCollapsed={collapsed} />;
      case 'client': return <ClientSidebarNav isCollapsed={collapsed} />;
      case 'staff': return <StaffSidebarNav isCollapsed={collapsed} />;
      case 'engineer': return <EngineerSidebarNav isCollapsed={collapsed} />;
      case 'department':
        if (roleData?.slug) {
          return <DepartmentSidebarNav department={roleData.slug} isCollapsed={collapsed} />;
        }
        return null;
      default: return null;
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      {shouldShowSidebar && (
          <aside className={cn(
            "bg-sidebar text-sidebar-foreground flex flex-col border-r border-sidebar-border transition-all duration-300 ease-in-out hidden md:flex fixed h-full z-30",
            isSidebarCollapsed ? "md:w-16" : "md:w-64"
          )}>
            <div className="p-4 border-b border-sidebar-border flex items-center justify-center h-14">
               <Link href="/" className="flex items-center justify-center">
                   <Logo isCollapsed={isSidebarCollapsed} size={isSidebarCollapsed ? 'sm' : 'md'} />
                </Link>
            </div>

            {!isSidebarCollapsed && (
                 <div className="p-4 text-sm border-b border-sidebar-border">
                   <p className="font-medium">{sidebarTitle}</p>
                   {sidebarSubtitle && <p className="text-xs text-muted-foreground">{sidebarSubtitle}</p>}
                   {displayIcon && (userRole === 'department' || userRole === 'engineer') && (
                       <div className="flex items-center space-x-2 mt-1">
                           <FontAwesomeIcon icon={displayIcon} className="h-4 w-4 text-muted-foreground shrink-0" />
                           <span className="font-semibold text-sm whitespace-nowrap">{roleData?.departmentName || roleData?.userRole || "Portal"}</span>
                       </div>
                   )}
                 </div>
             )}

            <nav className="flex-1 overflow-y-auto p-2">
              {renderSidebarNav(isSidebarCollapsed)}
            </nav>

             {userRole === 'department' && roleData?.slug && !isSidebarCollapsed && (
                 <div className="p-2 border-t border-sidebar-border mt-auto max-h-48 overflow-y-auto">
                    <h4 className="text-xs font-semibold uppercase text-muted-foreground px-1 mb-1">Team Members</h4>
                     <DepartmentStaffList department={roleData.slug} />
                 </div>
             )}
            <div className="p-2 border-t border-sidebar-border mt-auto">
            </div>
          </aside>
      )}

      <div className={cn("flex-1 flex flex-col transition-all duration-300 ease-in-out", shouldShowSidebar && (isSidebarCollapsed ? "md:ml-16" : "md:ml-64"))}>
         <header className="sticky top-0 z-50 flex h-14 items-center justify-between gap-4 border-b bg-background px-4 sm:px-6">
           {shouldShowSidebar && (
               <Button
                 variant="ghost"
                 size="icon"
                 onClick={toggleSidebar}
                 className="text-muted-foreground hover:text-foreground md:flex hidden"
                 aria-label={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
               >
                 <FontAwesomeIcon icon={isSidebarCollapsed ? faBars : faTimes} className="h-5 w-5" />
               </Button>
           )}
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground md:hidden">
                    <FontAwesomeIcon icon={faBars} className="h-5 w-5" />
                    <span className="sr-only">Open menu</span>
                    </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-64 p-0 bg-sidebar text-sidebar-foreground">
                     <SheetHeader className="p-4 border-b border-sidebar-border flex items-center justify-center h-14">
                        <SheetTitle className="sr-only">{sidebarTitle} Menu</SheetTitle>
                         <Link href="/" className="flex items-center justify-center" onClick={closeMobileMenu}>
                            <Logo size="md" />
                         </Link>
                    </SheetHeader>

                    <div className="p-4 text-sm border-b border-sidebar-border">
                        <p className="font-medium">{sidebarTitle}</p>
                        {sidebarSubtitle && <p className="text-xs text-muted-foreground">{sidebarSubtitle}</p>}
                        {displayIcon && (userRole === 'department' || userRole === 'engineer') && (
                           <div className="flex items-center space-x-2 mt-1">
                               <FontAwesomeIcon icon={displayIcon} className="h-4 w-4 text-muted-foreground shrink-0" />
                               <span className="font-semibold text-sm whitespace-nowrap">{roleData?.departmentName || roleData?.userRole || "Portal"}</span>
                           </div>
                       )}
                    </div>

                    <nav className="flex-1 overflow-y-auto p-2" onClick={closeMobileMenu}>
                        {renderSidebarNav(false)}
                    </nav>
                    {userRole === 'department' && roleData?.slug && (
                         <div className="p-2 border-t border-sidebar-border mt-auto max-h-48 overflow-y-auto">
                            <h4 className="text-xs font-semibold uppercase text-muted-foreground px-1 mb-1">Team Members</h4>
                             <DepartmentStaffList department={roleData.slug} />
                         </div>
                    )}
                </SheetContent>
            </Sheet>

           <div className="flex items-center gap-4 ml-auto">
              <UserProfileDropdown />
           </div>
        </header>

        <main className="flex-1 p-4 md:p-6 lg:p-8 bg-secondary/10 overflow-y-auto">
          {children}
        </main>

        <footer className="py-4 px-4 sm:px-6 border-t text-center text-xs text-muted-foreground bg-background">
          Danhajiya Home and Apartment LTD &copy; {new Date().getFullYear()}
        </footer>
      </div>
      <Toaster />
    </div>
  );
}
