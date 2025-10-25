'use client';

import React, { useCallback, useMemo } from 'react';
import { useRouter, useSearchParams as useSearchParamsNext } from 'next/navigation';

import LoadRetry from '@smartwyre/components/lib/LoadRetry';
import LoginError from '@smartwyre/components/lib/LoginError';
import useAuthentication from '@smartwyre/hooks/lib/useAuthentication';
import useSearchParams from '@smartwyre/hooks/lib/useSearchParams';
import useLoginCallback from '@smartwyre/hooks/lib/useLoginCallback';

interface LoginCallbackSearchParams {
  error_description: string | undefined;
}

const LoginCallbackComponent = () => {
  /**
   * Navigation hooks imported from next/navigation
   *  - useRouter to do the routing
   *  - useSearchParams | useSearchParamsNext to get the query params from url
   * the alias useSearchParamsNext is used instead of useSearchParams to avoid conflicts with the custon hook useSearchParams
   */
  const router = useRouter();
  const searchParams = useSearchParamsNext();

  const { isAuthenticated, signOut } = useAuthentication();

  const searchParamsMemo = useMemo(() => searchParams.toString(), [searchParams]);

  const params = useSearchParams<LoginCallbackSearchParams>(searchParamsMemo);

  // Redirect to Organizations page
  const redirectCallback = useCallback(() => router.replace('/organizations'), [router]);

  /**
   * Custom hook to manage login redirect
   */
  useLoginCallback(params.error_description)

  // Validate if user is Authenticated, if true calls the redirect function
  if (isAuthenticated) {
    redirectCallback();
  }

  // If an error is present from the authorize call then send the user to an error page instead of back to login without context.
  if (params.error_description) {
    return <LoginError error={params.error_description} onTryAgain={signOut} />
  }

  // While doing the login validation, a loading is shown to the user.
  return <LoadRetry isLoading cover />;
};

export default LoginCallbackComponent;
