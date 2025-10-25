'use client';

import React, { useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { OktaAuth, toRelativeUrl } from '@okta/okta-auth-js';
import { QueryClient, QueryClientProvider } from 'react-query';
import ConfigProvider from 'antd/lib/config-provider';

import AuthenticatorInitializer from '@smartwyre/components/lib/AuthenticatorInitializer';

import '@smartwyre/scss/lib/index.scss';

const client = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 300000,
    },
  },
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  // This prop allows you to specify a function that will be called after the Okta Auth SDK redirects the user back to your application after a successful login.

  // restoreOriginalUri is useful if we want to prevent the users from being redirected to the home page of the application after every login. For example, if a user is trying to access a protected route, you can use the restoreOriginalUri prop to redirect them back to that route after they have successfully logged in.
  const restoreOriginalUri = useCallback(
    async (_oktaAuth: OktaAuth, originalUri: string) => {
      // The router.push function is used to navigate to a new URL.
      // toRelativeUrl is a function that generates a relative URL from the provided parameters.
      // If originalUri is falsy, a default value of '/' is used.
      // window.location.origin retrieves the origin (protocol, host, and port) of the current window.
      // In summary when invoked, it uses the router object to navigate to a relative URL based on the provided originalUri or a default value of '/'.
      const isAuthenticated = await _oktaAuth.isAuthenticated();
      if (!isAuthenticated) {
        router.replace(toRelativeUrl(originalUri || '/', window.location.origin));
      }
    },
    [router],
  );

  return (
    <html lang="en">
      <body>
        <QueryClientProvider client={client}>
          <AuthenticatorInitializer
            redirectUri={process.env.NEXT_PUBLIC_OKTA_AUTH_REDIRECT_URI as string}
            clientId={process.env.NEXT_PUBLIC_OKTA_AUTH_CLIENT_ID as string}
            issuer={process.env.NEXT_PUBLIC_OKTA_AUTH_ISSUER as string}
            restoreOriginalUri={restoreOriginalUri}
          >
            <ConfigProvider theme={{ hashed: false }}>
              {children}
            </ConfigProvider>
          </AuthenticatorInitializer>
        </QueryClientProvider>
      </body>
    </html>
  );
}
