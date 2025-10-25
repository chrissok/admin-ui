/* eslint-disable */
/* tslint:disable */


export interface AdminOrganizationsEndpointsCreateOrganizationBodyReq {
  name: string | null;
  websiteUrl: string | null;
  orgCode: string | null;
  isPayingCustomer: boolean;
  headquartersName: string | null;
  zipCopde: string | null;
  gln: string | null;
  state: string | null;
  region: string | null;
  address1: string | null;
  address2: string | null;
  /** @format double */
  latitude: number;
  /** @format double */
  longitude: number;
  city: string | null;
  county: string | null;
  countyFipsCode: string | null;
  phone: string | null;
  email: string | null;
  isActive: boolean;
  aliases: string[] | null;
}

export interface ApiResponseAdminOrganizationsListQueryResponse {
  status: string | null;
  succeeded: boolean;
  dateTimeUtc: string;
  errors: FrameworkApplicationResponsesApplicationMessage[] | null;
  messages: FrameworkApplicationResponsesApplicationMessage[] | null;
  data: AdminOrganizationsListQueryResponse | null;
}

export interface AdminOrganizationsListQueryResponse {
  organizations: Organization[];
  totalRecordCount: number;
}

export interface Organization {
  id: number;
  name: string;
  orgNodeUrl: string;
}


export interface FrameworkWebResponsesApiResponse {
  status: string | null;
  succeeded: boolean;
  /** @format date-time */
  dateTimeUtc: string;
  errors: FrameworkApplicationResponsesApplicationMessage[] | null;
  messages: FrameworkApplicationResponsesApplicationMessage[] | null;
}


export interface FrameworkApplicationResponsesApplicationMessage {
  key: string | null;
  description: string | null;
}


export interface AdminOrganizationsListParams {
  search?: string;
  /** @format int32 */
  limit: number | string;
  /** @format int32 */
  offset: number | string;
}

