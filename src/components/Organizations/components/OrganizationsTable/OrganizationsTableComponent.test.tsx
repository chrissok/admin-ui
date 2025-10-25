import React, { FC, PropsWithChildren } from 'react';

import { render, screen } from '@testing-library/react';

import { QueryClient, QueryClientProvider } from 'react-query';

import setUpMoxios from '@smartwyre/utils/lib/setUpMoxios/setUpMoxios';

import { AdminOrganizationsListQueryResponse } from '@/__mock-data__/api/admin/organizations/AdminOrganizationsListQueryResponse';
import createTestingClient from '@smartwyre/utils/lib/testing/createTestingRQClient';

import OrganizationsTableComponent from './OrganizationsTableComponent';

jest.mock('next/navigation');

describe('<OrganizationsTableComponent />', () => {
  const moxios = setUpMoxios();

  const Wrapper: (client: QueryClient) => FC<PropsWithChildren> =
    (client: QueryClient) =>
      ({ children }) =>
        <QueryClientProvider client={client}>{children}</QueryClientProvider>

  it('should render column headers', async () => {
    const client = createTestingClient();

    moxios.stubOnce('GET', '/api/admin/organizations?limit=10&offset=0', {
      status: 200,
      response: {
        data: AdminOrganizationsListQueryResponse,
      },
    });

    render(<OrganizationsTableComponent />, { wrapper: Wrapper(client) });

    await screen.findByText('Organization Name');
    await screen.findByText('Organization URL');
  });

  it('should render the first row of data', async () => {
    const client = createTestingClient();

    moxios.stubOnce('GET', '/api/admin/organizations?limit=10&offset=0', {
      status: 200,
      response: {
        data: AdminOrganizationsListQueryResponse,
      },
    });

    render(<OrganizationsTableComponent />, { wrapper: Wrapper(client) });

    const name = AdminOrganizationsListQueryResponse.organizations[0].name;
    const url = `https://${AdminOrganizationsListQueryResponse.organizations[0].orgNodeUrl}.smartwyre.app`;

    expect(await screen.findByText(name));
    expect(await screen.findByText(url));
  });

  it('should render total number of records', async () => {
    const client = createTestingClient();

    moxios.stubOnce('GET', '/api/admin/organizations?limit=10&offset=0', {
      status: 200,
      response: {
        data: AdminOrganizationsListQueryResponse,
      },
    });

    render(<OrganizationsTableComponent />, { wrapper: Wrapper(client) });

    expect(await screen.findByText(`${AdminOrganizationsListQueryResponse.totalRecordCount} Organizations`)).toBeInTheDocument();
  });
});
