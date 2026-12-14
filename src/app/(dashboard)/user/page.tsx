import type { Metadata } from 'next';

import { CONFIG } from 'src/config-global';

import { UserView } from 'src/sections/user/view';

// ----------------------------------------------------------------------

export const metadata: Metadata = { title: `User - ${CONFIG.appName}` };

export default function Page() {
  return <UserView />;
}
