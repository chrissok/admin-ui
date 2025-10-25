import React from 'react';
import { render, screen } from '@testing-library/react';

import SideMenu from './SideMenu';

describe('<SideMenu />', () => {
  const hrefOrg = '/organizations';
  const label = 'Organizations';

  it('should render', async () => {
    render(<SideMenu />);
    expect(await screen.findByTestId('SideMenu:wrapper')).toBeInTheDocument();
  });

  it('Smartwyre logo should be present', async () => {
    render(<SideMenu />);
    expect(await screen.findByTestId('Logo:present')).toBeInTheDocument();
  });

  it('there should be menu items', async () => {
    render(<SideMenu />);
    expect(await screen.findByText(label)).toBeInTheDocument();
  });

  it('there should be an item for organizations section', async () => {
    render(<SideMenu />);

    const linkElement = await screen.findByTestId('SideMenu:item:0');
    const anchor = linkElement.getElementsByTagName('a')[0];

    expect(anchor).toHaveAttribute('href', hrefOrg);
    expect(linkElement).toHaveTextContent(label);
  });
});
