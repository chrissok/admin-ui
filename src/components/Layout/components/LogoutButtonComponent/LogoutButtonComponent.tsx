import React, { useCallback } from 'react';
import type { MouseEvent } from 'react';

import useAuthentication from '@smartwyre/hooks/lib/useAuthentication';
import { Button } from '@smartwyre/components/lib/Button/Button';

export const LogoutButtonComponent = () => {
  const { signOut } = useAuthentication();

  const handleSignOut = useCallback(
    (e: MouseEvent) => {
      e.preventDefault();
      signOut();
    },
    [signOut],
  );

  return (
    <Button data-testid="LogoutButtonComponent:signOut" onClick={handleSignOut} type="text">
      Log out
    </Button>
  );
};
