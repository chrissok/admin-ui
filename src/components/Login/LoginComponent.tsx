'use client';

import React from 'react';

import Spinner from '@smartwyre/components/lib/Spinner';
import useAuthentication from '@smartwyre/hooks/lib/useAuthentication';
import { usePathname, useSearchParams } from 'next/navigation';

import classes from './LoginComponent.module.scss';

const LoginComponent = () => {
  const { signIn } = useAuthentication();

  const pathname = usePathname();
  const searchParams = useSearchParams();

  React.useEffect(() => {
    const idp = searchParams.get('idp') ?? undefined;
    if (signIn) {
      let orginalUri = pathname;
      if (searchParams) {
        orginalUri += searchParams.toString();
      }

      signIn(idp, orginalUri);
    }
  }, [signIn, searchParams, pathname]);

  return (
    <div className={classes.wrapper}>
      <Spinner />
    </div>
  );
};

export default LoginComponent;
