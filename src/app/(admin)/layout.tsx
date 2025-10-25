'use client';

import { useMemo } from 'react';
import { usePathname } from 'next/navigation';

import InitAxios from '@smartwyre/components/lib/InitAxios';
import useAuthentication from '@smartwyre/hooks/lib/useAuthentication';
import authenticatedAxios from '@smartwyre/utils/lib/authenticatedAxios/authenticatedAxios';

import LayoutComponent from '@/components/Layout/LayoutComponent';
import { useListenEventsSignalR } from '@/hooks/signalR/useListenEventsSignalR';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathName = usePathname();
  const { isAuthenticated, signOut } = useAuthentication();

  useListenEventsSignalR();

  /**
   * When route changes check to see if the user is authenticated
   * `useMemo` to run before render
   */
  useMemo(() => {
    if (isAuthenticated === false) {
      signOut();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathName]);

  return (
    <InitAxios
      apiUrl={process.env.NEXT_PUBLIC_API_URL as string}
      axiosInstance={authenticatedAxios}
    >
      <LayoutComponent>
        {children}
      </LayoutComponent>
    </InitAxios>
  );
}
