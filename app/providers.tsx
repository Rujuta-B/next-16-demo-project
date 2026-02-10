'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import NProgress from 'nprogress';

export default function NProgressProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  useEffect(() => {
    NProgress.configure({ showSpinner: false });
    NProgress.start();
  }, [pathname]);

  useEffect(() => {
    NProgress.done();
  }, [pathname]);

  return <>{children}</>;
}
