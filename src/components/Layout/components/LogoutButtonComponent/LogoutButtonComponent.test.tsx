import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import * as useOktaAuth from '@okta/okta-react';
import setUpSinon from '@smartwyre/utils/lib/setUpSinon';
import { LogoutButtonComponent } from './LogoutButtonComponent';

const signOutSpy = jest.fn();

describe('<LogoutButtonComponent />', () => {
  const sinon = setUpSinon();

  beforeEach(() => {
    sinon.stub(useOktaAuth, 'useOktaAuth').returns({
      authState: {
        isAuthenticated: true,
      },
      oktaAuth: {
        signOut: signOutSpy,
      } as unknown,
    });
  });

  it('should render', () => {
    render(<LogoutButtonComponent />);
    screen.getByText('Log out');
  });

  it('succeed when submits signout', () => {
    render(<LogoutButtonComponent />);
    const button = screen.getByText('Log out');

    fireEvent.click(button);

    expect(signOutSpy).toHaveBeenCalled();
  });
});
