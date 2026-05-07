
'use client';

import type { ReactNode } from 'react';

interface EngineerDashboardLayoutProps {
  children: ReactNode;
}

export default function EngineerDashboardLayout({ children }: EngineerDashboardLayoutProps) {
  // This layout is primarily a pass-through.
  // The main dashboard layout (src/app/dashboard/layout.tsx) handles the
  // overall structure including sidebar and header based on the 'engineer' role.
  return (
    <>
      {children}
    </>
  );
}
