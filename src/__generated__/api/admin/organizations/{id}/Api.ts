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
  AdminOrganizationsEndpointsUpdateOrganizationBodyReq,
  ApiResponseOrganizationDetailQueryResponse,
  FrameworkWebResponsesApiResponse,
} from './data-contracts';
import { ContentType, HttpClient, RequestParams } from '@/axios/http-client';

export class Api<SecurityDataType = unknown> extends HttpClient<SecurityDataType> {
  /**
   * No description
   *
   * @tags Organizations
   * @name AdminOrganizationsDetail
   * @request GET:/api/admin/organizations/{id}
   */
  adminOrganizationsDetail = async (variables: { id: number; requestParams?: RequestParams }) => {
    const { id } = variables;
    const { data } = await this.request<ApiResponseOrganizationDetailQueryResponse, FrameworkWebResponsesApiResponse>({
      path: `/api/admin/organizations/${id}`,
      method: 'GET',
      ...variables.requestParams,
    });
    return data;
  };
  /**
   * No description
   *
   * @tags Organizations
   * @name AdminOrganizationsUpdate
   * @request PUT:/api/admin/organizations/{id}
   */
  adminOrganizationsUpdate = async (variables: {
    id: number;
    data: AdminOrganizationsEndpointsUpdateOrganizationBodyReq;
    requestParams?: RequestParams;
  }) => {
    const { id } = variables;
    const { data } = await this.request<
      FrameworkWebResponsesApiResponse,
      FrameworkWebResponsesApiResponse
    >({
      path: `/api/admin/organizations/${id}`,
      method: 'PUT',
      body: variables.data,
      type: ContentType.Json,
      format: 'json',
      ...variables.requestParams,
    });
    return data;
  };
}

/**
  Cache keys
 */

export const adminOrganizationsDetailQueryCacheKey = (variables: {
  id: number;
  requestParams?: RequestParams;
}) => {
  const { id } = variables;
  return [`api`, `admin`, `organizations`, `${id}`, variables.id, variables.requestParams].filter(
    filterCacheKey,
  );
};

/**
  Query Hooks
 */

export const useAdminOrganizationsDetailQuery = (
  variables: { id: number; requestParams?: RequestParams },
  options?: Omit<UseQueryOptions<ApiResponseOrganizationDetailQueryResponse, AxiosError<any>>, 'queryKey' | 'queryFn'>,
) => {
  return useQuery(
    adminOrganizationsDetailQueryCacheKey(variables),
    () => new Api().adminOrganizationsDetail(variables),
    options,
  );
};

/**
  Mutation Hooks
 */

export const useAdminOrganizationsUpdateMutation = (
  options?: Omit<
    UseMutationOptions<
      FrameworkWebResponsesApiResponse,
      AxiosError<FrameworkWebResponsesApiResponse>,
      {
        id: number;
        data: AdminOrganizationsEndpointsUpdateOrganizationBodyReq;
        requestParams?: RequestParams;
      },
      unknown
    >,
    'mutationFn'
  >,
) => {
  return useMutation(new Api().adminOrganizationsUpdate, options);
};
