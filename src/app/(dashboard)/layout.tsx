'use client';

import { DashboardLayout } from 'src/layouts/dashboard';

// ----------------------------------------------------------------------

export default function Layout({ children }: { children: React.ReactNode }) {
  return <DashboardLayout>{children}</DashboardLayout>;
}
