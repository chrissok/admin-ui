import React from 'react';
import { render, screen } from '@testing-library/react';

import LayoutComponent from './LayoutComponent';

describe('<LayoutComponent />', () => {
  it('should render', async () => {
    render(<LayoutComponent />);
    expect(await screen.findByTestId('LayoutComponent:renderLayout')).toBeInTheDocument();
  });

  it('should render SideMenuComponent', async () => {
    render(<LayoutComponent />);
    expect(await screen.findByTestId('SideMenu:wrapper')).toBeInTheDocument();
  });

  it('should render HeaderComponent', async () => {
    render(<LayoutComponent />);
    expect(await screen.findByTestId('HeaderComponent:showHeader')).toBeInTheDocument();
  });
});
