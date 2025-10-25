import React, { FC, memo, useCallback, useMemo } from 'react';
import Input from 'antd/lib/input';
import { useRouter, useSearchParams as useSearchParamsNext } from 'next/navigation';

import Filters from '@smartwyre/components/lib/Filters';
import { PaginationFragment } from '@smartwyre/components/lib/Table/fragments/Pagination';
import useSearchParams from '@smartwyre/hooks/lib/useSearchParams';
import useFilter from '@smartwyre/hooks/lib/useFilter';

import { AdminOrganizationsListParams } from '@/__generated__/api/admin/organizations/data-contracts';

const { Search } = Input;

export interface OrganizationsFilters extends PaginationFragment {
  search: string;
}

const OrganizationsFiltersComponent: FC = () => {
  const router = useRouter();
  const searchParams = useSearchParamsNext();

  const searchParamsMemo = useMemo(() => searchParams.toString(), [searchParams]);

  const params = useSearchParams<AdminOrganizationsListParams>(searchParamsMemo);

  const handleNavigate = useCallback(
    (search: string) => {
      router.push(`?${search}`);
    },
    [router],
  );

  const {
    isInDefaultState,
    resetToDefaultState,
    selectedFilters,
    updateSearchParams,
    updateSelectedFilters,
  } = useFilter<AdminOrganizationsListParams>(
    params,
    handleNavigate,
    {
      search: '',
      offset: 0,
      limit: 10,
    },
    ['offset', 'limit'],
  );

  return (
    <Filters
      onSave={() => {
        updateSearchParams(selectedFilters);
      }}
      onClear={resetToDefaultState}
      showClear={!isInDefaultState}
      searchElement={
        <Search
          onChange={(e) => updateSelectedFilters({ search: e.target.value })}
          placeholder="Search"
          onSearch={(search) => {
            updateSearchParams({
              search: search === '' ? undefined : search,
              offset: 0,
            });
          }}
          onBlur={(e) => {
            updateSearchParams({
              search: e.target.value === '' ? undefined : e.target.value,
              offset: 0,
            });
          }}
          data-testid="OrganizationsFiltersComponent:search"
        />
      }
    />
  );
};

export default memo(OrganizationsFiltersComponent);
