/* eslint-disable */
/* tslint:disable */


export interface AdminOrganizationsEndpointsUpdateOrganizationContactInfoBodyReq {
  name: string | null;
  gln: string | null;
  addressLineOne: string | null;
  addressLineTwo: string | null;
  city: string | null;
  county: string | null;
  customerServicePhone: string | null;
  zipCode: string | null;
  state: string | null;
  region: string | null;
  /** @format double */
  lat: number;
  /** @format double */
  lon: number;
  countyFipsCode: string | null;
  customerServiceEmail: string | null;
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

