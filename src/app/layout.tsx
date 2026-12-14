import type { Metadata, Viewport } from 'next';

import 'src/global.css';
import { CONFIG } from 'src/config-global';

import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';

import { Providers } from './providers';

// ----------------------------------------------------------------------

export const metadata: Metadata = {
  title: CONFIG.appName,
  description:
    'SCO es un sistema de gestión integral para la clinica Gismondi que optimiza la administración de pacientes, citas y expedientes médicos.',
  icons: [{ rel: 'icon', url: '/favicon.ico' }],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#000000',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppRouterCacheProvider>
          <Providers>{children}</Providers>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
