

'use client'; 

import type { ReactNode } from 'react';
// Removed imports related to header as it's handled by the main DashboardLayout

interface StaffDashboardLayoutProps {
  children: ReactNode;
}

export default function StaffDashboardLayout({ children }: StaffDashboardLayoutProps) {
  // This layout no longer defines its own header or full sidebar structure.
  // It just provides the main content area for staff pages.
  // The main header and sidebar are handled by src/app/dashboard/layout.tsx.
  // Specific staff data for the sidebar header 
  // is now managed within src/app/dashboard/layout.tsx based on the 'staff' role.

  return (
    <>
      {children}
    </>
  );
}
