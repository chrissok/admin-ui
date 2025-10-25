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
  AdminOrganizationsEndpointsCreateOrganizationBodyReq,
  AdminOrganizationsListParams,
  ApiResponseAdminOrganizationsListQueryResponse,
  FrameworkWebResponsesApiResponse,
} from './data-contracts';

import { ContentType, HttpClient, RequestParams } from '@/axios/http-client';

export class Api<SecurityDataType = unknown> extends HttpClient<SecurityDataType> {
  /**
   * No description
   *
   * @tags Organizations
   * @name AdminOrganizationsCreate
   * @request POST:/api/admin/organizations
   */
  adminOrganizationsCreate = async (variables: {
    data: AdminOrganizationsEndpointsCreateOrganizationBodyReq;
    requestParams?: RequestParams;
  }) => {
    const { data } = await this.request<
      FrameworkWebResponsesApiResponse,
      FrameworkWebResponsesApiResponse
    >({
      path: `/api/admin/organizations`,
      method: 'POST',
      body: variables.data,
      type: ContentType.Json,
      format: 'json',
      ...variables.requestParams,
    });
    return data;
  };
  /**
   * No description
   *
   * @tags Organizations
   * @name AdminOrganizationsList
   * @request GET:/api/admin/organizations
   */
  adminOrganizationsList = async (variables: {
    query: AdminOrganizationsListParams;
    requestParams?: RequestParams;
  }) => {
    const { data } = await this.request<ApiResponseAdminOrganizationsListQueryResponse, FrameworkWebResponsesApiResponse>({
      path: `/api/admin/organizations`,
      method: 'GET',
      query: variables.query,
      ...variables.requestParams,
    });
    return data;
  };
}

/**
  Cache keys
 */

export const adminOrganizationsListQueryCacheKey = (variables: {
  query: AdminOrganizationsListParams;
  requestParams?: RequestParams;
}) => {
  return [`api`, `admin`, `organizations`, variables.query, variables.requestParams].filter(
    filterCacheKey,
  );
};

/**
  Query Hooks
 */

export const useAdminOrganizationsListQuery = (
  variables: { query: AdminOrganizationsListParams; requestParams?: RequestParams },
  options?: Omit<UseQueryOptions<ApiResponseAdminOrganizationsListQueryResponse, AxiosError<FrameworkWebResponsesApiResponse>>, 'queryKey' | 'queryFn'>,
) => {
  return useQuery(
    adminOrganizationsListQueryCacheKey(variables),
    () => new Api().adminOrganizationsList(variables),
    options,
  );
};

/**
  Mutation Hooks
 */

export const useAdminOrganizationsCreateMutation = (
  options?: Omit<
    UseMutationOptions<
      FrameworkWebResponsesApiResponse,
      AxiosError<FrameworkWebResponsesApiResponse>,
      { data: AdminOrganizationsEndpointsCreateOrganizationBodyReq; requestParams?: RequestParams },
      unknown
    >,
    'mutationFn'
  >,
) => {
  return useMutation(new Api().adminOrganizationsCreate, options);
};
