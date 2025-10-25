import React, { FC, PropsWithChildren } from 'react';

import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from 'react-query';
import notification from 'antd/lib/notification';

import setUpMoxios from '@smartwyre/utils/lib/setUpMoxios/setUpMoxios';
import setUpSinon from '@smartwyre/utils/lib/setUpSinon';
import wait from '@smartwyre/utils/lib/wait'

import { OrganizationDetailQueryResponse } from '@/__mock-data__/api/admin/organizations/{id}/OrganizationDetailQueryResponse';
import createTestingClient from '@smartwyre/utils/lib/testing/createTestingRQClient';

import ContactInformation from './ContactInformation';

describe('<ContactInformation />', () => {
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

    render(<ContactInformation activeTab="ContactInfo" id={24} setUnsavedChanges={() => null} />, {
      wrapper: Wrapper(client),
    });

    await waitFor(wait)

    fireEvent.change(screen.getByTestId('ContactInformation:inputName'), {
      target: { value: 'smartwyre' },
    });

    const cancelButton = await screen.findByText('Cancel')

    fireEvent.click(cancelButton);

    expect(await screen.findByTestId('ContactInformation:cancelationModal')).toBeInTheDocument();
  });

  it('form submission should return update successful', async () => {
    moxios.stubOnce('GET', '/api/admin/organizations/24', {
      status: 200,
      response: {
        data: OrganizationDetailQueryResponse,
      },
    });

    moxios.stubOnce('PUT', '/api/admin/organizations/24/contact-info', {
      status: 200,
      response: {
        data: {},
      },
    });

    render(<ContactInformation activeTab="ContactInfo" id={24} setUnsavedChanges={() => null} />, {
      wrapper: Wrapper(client),
    });

    fireEvent.change(screen.getByTestId('ContactInformation:inputName'), {
      target: { value: 'smartwyre' },
    });

    fireEvent.change(screen.getByTestId('ContactInformation:inputGln'), {
      target: { value: 1586547126584 },
    });

    fireEvent.change(screen.getByTestId('ContactInformation:inputZipcode'), {
      target: { value: 98521 },
    });

    fireEvent.change(screen.getByTestId('ContactInformation:inputFips'), {
      target: { value: 87413 },
    });

    fireEvent.click(screen.getByText('Update'));

    expect(await screen.findByTestId('ContactInformation:saveModal')).toBeInTheDocument();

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

    moxios.stubOnce('PUT', '/api/admin/organizations/24/contact-info', {
      status: 400,
      response: {
        data: {},
      },
    });

    const notificationErrorStub = sinon.stub(notification, 'error');

    render(<ContactInformation activeTab="ContactInfo" id={24} setUnsavedChanges={() => null} />, {
      wrapper: Wrapper(client),
    });

    fireEvent.change(screen.getByTestId('ContactInformation:inputName'), {
      target: { value: 'smartwyre' },
    });

    fireEvent.change(screen.getByTestId('ContactInformation:inputGln'), {
      target: { value: 1586547126584 },
    });

    fireEvent.change(screen.getByTestId('ContactInformation:inputZipcode'), {
      target: { value: 98521 },
    });

    fireEvent.change(screen.getByTestId('ContactInformation:inputFips'), {
      target: { value: 87413 },
    });

    fireEvent.click(screen.getByText('Update'));

    expect(await screen.findByTestId('ContactInformation:saveModal')).toBeInTheDocument();

    fireEvent.click(screen.getByText('Save'));

    await waitFor(() => expect(notificationErrorStub.callCount).toEqual(1));
  });
});
