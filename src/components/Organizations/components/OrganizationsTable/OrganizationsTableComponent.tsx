import React, { FC, memo, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams as useSearchParamsNext } from 'next/navigation';

import Checkbox from 'antd/lib/checkbox/Checkbox';
import useSearchParams from '@smartwyre/hooks/lib/useSearchParams';
import LoadRetry from '@smartwyre/components/lib/LoadRetry';
import Table from '@smartwyre/components/lib/Table';

import { env } from '@/fragments/Environment/environment';
import {
  AdminOrganizationsListParams,
  Organization,
} from '@/__generated__/api/admin/organizations/data-contracts';
import { useAdminOrganizationsListQuery } from '@/__generated__/api/admin/organizations/Api';
import classes from './OrganizationsTableComponent.module.scss';

const OrganizationsTableComponent: FC = () => {
  const router = useRouter();
  const searchParams = useSearchParamsNext();

  const searchParamsMemo = useMemo(() => searchParams.toString(), [searchParams]);

  const params = useSearchParams<AdminOrganizationsListParams>(searchParamsMemo);

  const queryResult = useAdminOrganizationsListQuery(
    { query: params },
    { keepPreviousData: true, enabled: !!params.limit },
  );

  const handleRowClick = (id: number) => {
    router.replace(`/organizations/${id}`);
  };

  const addEnvName = (orgNode: string) => {
    const hasEnvName = env.envName ? `.${env.envName}` : '';

    return `https://${orgNode}${hasEnvName}.smartwyre.app`;
  };

  const handleChange = useCallback(
    (queryString?: string) => {
      if (queryString) {
        const url = `?${queryString}`;
        router.push(url);
      }
    },
    [router],
  );

  if (queryResult.error || !queryResult.data?.data?.organizations) {
    return <LoadRetry {...queryResult} />;
  }

  return (
    <div className={classes.tableWrapper}>
      <p
        data-testid="OrganizationsTableComponent:totalRecordCount"
        className={classes['total-count']}
      >
        {queryResult.data.data.totalRecordCount} Organizations
      </p>
      <Table
        searchParams={searchParamsMemo}
        dataSource={queryResult.data.data.organizations}
        rowKey={(x: Organization) => `${x.id}`}
        loading={queryResult.isLoading || queryResult.isPreviousData}
        pagination={{
          total: queryResult.data.data.totalRecordCount,
          showSizeChanger: true,
        }}
        onNavigate={handleChange}
        fitScreen
        onRow={(row) => {
          return {
            onClick: () => handleRowClick(row.id),
          };
        }}
        styleType="SECONDARY"
        data-testid="OrganizationsTableComponent:table"
      >
        <Table.Column<Organization>
          title=" "
          key="check"
          render={() => <Checkbox onClick={(event) => event.stopPropagation()} />}
          className={Table.Classes.xxsmall}
        />
        <Table.Column<Organization>
          title="Organization Name"
          key="name"
          render={(_, item) => item.name}
          className={Table.Classes.large}
        />

        <Table.Column<Organization>
          title="Organization URL"
          key="orgNodeUrl"
          render={(_, item) => addEnvName(item.orgNodeUrl)}
          className={Table.Classes.medium}
        />
      </Table>
    </div>
  );
};

export default memo(OrganizationsTableComponent);
