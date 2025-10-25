/* eslint-disable */
/* tslint:disable */
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

import filterCacheKey from '@smartwyre/utils/lib/filterCacheKey';
import { AxiosError } from 'axios';
import { UseMutationOptions, UseQueryOptions, useMutation, useQuery } from 'react-query';
import {
  ContentType,
  HttpClient,
  RequestParams,
} from '@/axios/http-client';

import {
  ApiResponseFiltersUserFiltersCostListsQueriesGetUserCostListFiltersGetUserCostListFiltersQueryResponse,
  FiltersUserFiltersCommandsCreateUserFilterModelsCreateCostListUserFilterRequest,
  FrameworkWebResponsesApiResponse,
} from './data-contracts';

export class Api<SecurityDataType = unknown> extends HttpClient<SecurityDataType> {
  /**
   * No description
   *
   * @tags Filters
   * @name UserFiltersCostListCreate
   * @request POST:/api/user-filters/cost-list
   */
  userFiltersCostListCreate = async (variables: {
    data: FiltersUserFiltersCommandsCreateUserFilterModelsCreateCostListUserFilterRequest;
    requestParams?: RequestParams;
  }) => {
    const { data } = await this.request<void, any>({
      path: `/api/user-filters/cost-list`,
      method: 'POST',
      body: variables.data,
      type: ContentType.Json,
      ...variables.requestParams,
    });
    return data;
  };
  /**
   * No description
   *
   * @tags UserFilters
   * @name UserFiltersCostListList
   * @request GET:/api/user-filters/cost-list
   */
  userFiltersCostListList = async (variables: { requestParams?: RequestParams }) => {
    const { data } = await this.request<
      ApiResponseFiltersUserFiltersCostListsQueriesGetUserCostListFiltersGetUserCostListFiltersQueryResponse,
      FrameworkWebResponsesApiResponse
    >({
      path: `/api/user-filters/cost-list`,
      method: 'GET',
      format: 'json',
      ...variables.requestParams,
    });
    return data;
  };
}

/**
  Cache keys
 */

export const userFiltersCostListListQueryCacheKey = (variables: {
  requestParams?: RequestParams;
}) => {
  return [`api`, `user-filters`, `cost-list`, variables.requestParams].filter(filterCacheKey);
};

/**
  Query Hooks
 */

export const useUserFiltersCostListListQuery = (
  variables: { requestParams?: RequestParams },
  options?: Omit<
    UseQueryOptions<
      ApiResponseFiltersUserFiltersCostListsQueriesGetUserCostListFiltersGetUserCostListFiltersQueryResponse,
      AxiosError<FrameworkWebResponsesApiResponse>
    >,
    'queryKey' | 'queryFn'
  >,
) => {
  return useQuery(
    userFiltersCostListListQueryCacheKey(variables),
    () => new Api().userFiltersCostListList(variables),
    options,
  );
};

/**
  Mutation Hooks
 */

export const useUserFiltersCostListCreateMutation = (
  options?: Omit<
    UseMutationOptions<
      void,
      AxiosError<any>,
      {
        data: FiltersUserFiltersCommandsCreateUserFilterModelsCreateCostListUserFilterRequest;
        requestParams?: RequestParams;
      },
      unknown
    >,
    'mutationFn'
  >,
) => {
  return useMutation(new Api().userFiltersCostListCreate, options);
};
