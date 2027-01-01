'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Renders its children on every page except the homepage, which brings its
 * own footer and contact bar (see src/app/page.tsx).
 */
export default function ExceptHome({ children }: { children: ReactNode }) {
  return usePathname() === '/' ? null : <>{children}</>;
}
