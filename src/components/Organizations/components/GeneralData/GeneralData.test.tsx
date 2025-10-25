import React, { FC, PropsWithChildren } from 'react';

import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from 'react-query';
import notification from 'antd/lib/notification';

import setUpMoxios from '@smartwyre/utils/lib/setUpMoxios/setUpMoxios';
import setUpSinon from '@smartwyre/utils/lib/setUpSinon';
import createTestingClient from '@smartwyre/utils/lib/testing/createTestingRQClient';

import { OrganizationDetailQueryResponse } from '@/__mock-data__/api/admin/organizations/{id}/OrganizationDetailQueryResponse';

import GeneralData from './GeneralData';

describe('<GeneralData />', () => {
  const moxios = setUpMoxios();
  const sinon = setUpSinon();

  const Wrapper: (client: QueryClient) => FC<PropsWithChildren> =
    (client: QueryClient) =>
    ({ children }) =>
      <QueryClientProvider client={client}>{children}</QueryClientProvider>;

  const client = createTestingClient();

  it('should display the cancellation modal', async () => {
    moxios.stubOnce('GET', '/api/admin/organizations/24', {
      status: 200,
      response: {
        data: OrganizationDetailQueryResponse,
      },
    });

    render(<GeneralData id={24} activeTab="General" setUnsavedChanges={() => null} />, {
      wrapper: Wrapper(client),
    });

    const cancelButton = await screen.findByText('Cancel')

    fireEvent.click(cancelButton);

    expect(await screen.findByTestId('GeneralData:cancelationModal')).toBeInTheDocument();
  });

  it('should display the submit modal', async () => {
    moxios.stubOnce('GET', '/api/admin/organizations/24', {
      status: 200,
      response: {
        data: OrganizationDetailQueryResponse,
      },
    });

    render(<GeneralData id={24} activeTab="General" setUnsavedChanges={() => null} />, {
      wrapper: Wrapper(client),
    });

    fireEvent.change(screen.getByTestId('GeneralData:inputName'), {
      target: { value: 'smartwyre' },
    });
    fireEvent.change(screen.getByTestId('GeneralData:websiteUrl'), { target: { value: 'smart' } });

    fireEvent.click(screen.getByText('Update'));

    expect(await screen.findByTestId('GeneralData:saveModal')).toBeInTheDocument();
  });

  it('form submission should return update successful', async () => {
    moxios.stubOnce('GET', '/api/admin/organizations/24', {
      status: 200,
      response: {
        data: OrganizationDetailQueryResponse,
      },
    });

    moxios.stubOnce('PUT', '/api/admin/organizations/92150', {
      status: 200,
      response: {
        data: {},
      },
    });

    render(<GeneralData activeTab="General" id={24} setUnsavedChanges={() => null} />, {
      wrapper: Wrapper(client),
    });

    fireEvent.change(screen.getByTestId('GeneralData:inputName'), {
      target: { value: 'smartwyre' },
    });
    fireEvent.change(screen.getByTestId('GeneralData:websiteUrl'), { target: { value: 'smart' } });

    fireEvent.click(screen.getByText('Update'));

    expect(await screen.findByTestId('GeneralData:saveModal')).toBeInTheDocument();

    fireEvent.click(screen.getByText('Save'));

    expect(await screen.findByText('Organization Updated Successfully'));
  });

  it('form submission should return update error', async () => {
    moxios.stubOnce('GET', '/api/admin/organizations/24', {
      status: 200,
      response: {
        data: OrganizationDetailQueryResponse,
      },
    });

    moxios.stubOnce('PUT', '/api/admin/organizations/92150', {
      status: 422,
      response: {
        data: {},
      },
    });

    const notificationErrorStub = sinon.stub(notification, 'error');

    render(<GeneralData activeTab="General" id={24} setUnsavedChanges={() => null} />, {
      wrapper: Wrapper(client),
    });

    fireEvent.change(screen.getByTestId('GeneralData:inputName'), {
      target: { value: 'smartwyre' },
    });
    fireEvent.change(screen.getByTestId('GeneralData:websiteUrl'), { target: { value: 'smart' } });

    fireEvent.click(screen.getByText('Update'));

    expect(await screen.findByTestId('GeneralData:saveModal')).toBeInTheDocument();

    fireEvent.click(screen.getByText('Save'));

    await waitFor(() => expect(notificationErrorStub.callCount).toEqual(1));
  });
});
