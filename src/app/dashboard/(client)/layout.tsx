

'use client'; 

import type { ReactNode } from 'react';
// Removed imports related to header as it's handled by the main DashboardLayout

interface ClientDashboardLayoutProps {
  children: ReactNode;
}

export default function ClientDashboardLayout({ children }: ClientDashboardLayoutProps) {
  // This layout no longer defines its own header or full sidebar structure.
  // It just provides the main content area for client pages.
  // The main header and sidebar are handled by src/app/dashboard/layout.tsx.
  // Specific client data like name and plotAddress for the sidebar header 
  // is now managed within src/app/dashboard/layout.tsx based on the 'client' role.
  
  return (
    <>
      {children}
    </>
  );
}
