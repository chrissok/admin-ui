import { useEffect, useMemo } from 'react';
import { useQueryClient } from 'react-query';
import notification from 'antd/lib/notification';
import { useSearchParams as useSearchParamsNext } from 'next/navigation';

import useSignalRConnection from '@smartwyre/hooks/lib/signalR/useSignalRConnection';
import useJoinSignalRGroup from '@smartwyre/hooks/lib/signalR/useJoinSignalRGroup';
import useAuthentication from '@smartwyre/hooks/lib/useAuthentication';
import useSearchParams from '@smartwyre/hooks/lib/useSearchParams';

import AdminHubConnection from '@/utils/signalR/AdminHubConnection';
import { adminOrganizationsListQueryCacheKey } from '@/__generated__/api/admin/organizations/Api';
import { AdminOrganizationsListParams } from '@/__generated__/api/admin/organizations/data-contracts';

export function useListenEventsSignalR() {
  const { getAccessToken, smartwyreUserClaims } = useAuthentication();

  const searchParams = useSearchParamsNext();

  const searchParamsMemo = useMemo(() => searchParams.toString(), [searchParams]);

  const params = useSearchParams<AdminOrganizationsListParams>(searchParamsMemo);

  const token = getAccessToken();
  const baseApiUrl = process.env.NEXT_PUBLIC_API_URL;

  const connection = useSignalRConnection(token as string, baseApiUrl as string, AdminHubConnection, 'admin');
  useJoinSignalRGroup(connection, smartwyreUserClaims?.userid as number);

  const queryClient = useQueryClient();

  useEffect(() => {
    connection.createOrganizationSummary(() => {
      queryClient.invalidateQueries(
        adminOrganizationsListQueryCacheKey({ query: { limit: params.limit || '10', offset: params.offset || '0' } }),
      );
      notification.success({ message: 'Organization Created Successfully' });
    });
    connection.createOrganizationSummaryFailed(() => {
      notification.error({ message: 'The process of creating the organization has failed' });
    })

    return () => {
      connection.stop();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [connection, queryClient]);
}
