import type { Metadata } from 'next';

import { CONFIG } from 'src/config-global';

import { OverviewAnalyticsView as DashboardView } from 'src/sections/overview/view';

// ----------------------------------------------------------------------

export const metadata: Metadata = {
  title: `Dashboard - ${CONFIG.appName}`,
  description:
    'SCO es un sistema de gestión integral para la clinica Gismondi que optimiza la administración de pacientes, citas y expedientes médicos.',
};

export default function Page() {
  return <DashboardView />;
}
