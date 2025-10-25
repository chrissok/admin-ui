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

import { AxiosError } from 'axios';
import { UseMutationOptions, useMutation } from 'react-query';

import {
  AdminOrganizationsEndpointsUpdateOrganizationContactInfoBodyReq,
  FrameworkWebResponsesApiResponse,
} from './data-contracts';
import { ContentType, HttpClient, RequestParams } from '@/axios/http-client';

export class Api<SecurityDataType = unknown> extends HttpClient<SecurityDataType> {
  /**
   * No description
   *
   * @tags Organizations
   * @name AdminOrganizationsContactInfoUpdate
   * @request PUT:/api/admin/organizations/{id}/contact-info
   */
  adminOrganizationsContactInfoUpdate = async (variables: {
    id: number;
    data: AdminOrganizationsEndpointsUpdateOrganizationContactInfoBodyReq;
    requestParams?: RequestParams;
  }) => {
    const { id } = variables;
    const { data } = await this.request<
      FrameworkWebResponsesApiResponse,
      FrameworkWebResponsesApiResponse
    >({
      path: `/api/admin/organizations/${id}/contact-info`,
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

/**
  Query Hooks
 */

/**
  Mutation Hooks
 */

export const useAdminOrganizationsContactInfoUpdateMutation = (
  options?: Omit<
    UseMutationOptions<
      FrameworkWebResponsesApiResponse,
      AxiosError<FrameworkWebResponsesApiResponse>,
      {
        id: number;
        data: AdminOrganizationsEndpointsUpdateOrganizationContactInfoBodyReq;
        requestParams?: RequestParams;
      },
      unknown
    >,
    'mutationFn'
  >,
) => {
  return useMutation(new Api().adminOrganizationsContactInfoUpdate, options);
};
