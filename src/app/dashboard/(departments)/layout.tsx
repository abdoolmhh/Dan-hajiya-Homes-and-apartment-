
'use client';

import type { ReactNode } from 'react';
// No longer imports its own sidebar/header components or logic.
// It defers to the main src/app/dashboard/layout.tsx for that.

interface DepartmentGroupLayoutProps {
  children: ReactNode;
  // This layout does not directly receive dynamic 'department' params.
  // Those are handled by the nested [department]/layout.tsx and [department]/page.tsx.
}

export default function DepartmentGroupLayout({ children }: DepartmentGroupLayoutProps) {
  // This layout now acts as a simple pass-through for the (departments) route group.
  // The main dashboard layout (src/app/dashboard/layout.tsx) is responsible for
  // rendering the appropriate sidebar and header based on the full path, including
  // determining if the current view is for a specific department.
  return (
    <>
      {children}
    </>
  );
}
