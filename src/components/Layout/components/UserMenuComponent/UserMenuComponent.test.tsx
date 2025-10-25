import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import * as useOktaAuth from '@okta/okta-react';
import setUpSinon from '@smartwyre/utils/lib/setUpSinon';

import { UserMenuComponent } from './UserMenuComponent';

describe('<UserMenuComponent />', () => {
  const sinon = setUpSinon();

  beforeEach(() => {
    sinon.stub(useOktaAuth, 'useOktaAuth').returns({
      authState: {},
      oktaAuth: {
        signOut: jest.fn(),
      } as unknown,
    });
  });

  it('should render', () => {
    render(<UserMenuComponent />);
    screen.getByTestId('UserMenuComponent:showUserMenu');
  });

  it('should diplay user menu', async () => {
    render(<UserMenuComponent />);

    fireEvent.click(screen.getByTestId('UserMenuComponent:showUserMenu'));

    expect(await screen.findByTestId('LogoutButtonComponent:signOut')).toBeInTheDocument();
  });
});
