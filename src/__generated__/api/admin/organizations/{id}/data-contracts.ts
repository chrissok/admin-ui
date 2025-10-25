/* eslint-disable */
/* tslint:disable */


export interface AdminOrganizationsEndpointsUpdateOrganizationBodyReq {
  name: string | null;
  websiteUrl: string | null;
  isPayingCustomer: boolean;
  aliases: string[] | null;
	isActive:boolean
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

export interface ApiResponseOrganizationDetailQueryResponse {
  status: string | null;
  succeeded: boolean;
  dateTimeUtc: string;
  errors: FrameworkApplicationResponsesApplicationMessage[] | null;
  messages: FrameworkApplicationResponsesApplicationMessage[] | null;
  data: OrganizationDetailQueryResponse | null;
}
export interface OrganizationDetailQueryResponse {
	id: number;
  name: string;
  websiteUrl: string;
	aliases: string[] | null;
	mainHeadquartersLocation: MainHeadquartersLocation;
	organizationSettings: OrganizationSettings;
	contactPoints: ContactPoint[];
	isPayingCustomer: boolean;
	isActive: boolean;
	orgNodeCode: OrgNodeCode

}
export interface MainHeadquartersLocation{
	id?: number;
  name?: string;
  addressLineOne?: string;
  addressLineTwo?: string;
  county?: null | string;
  city?: string;
  zipcode?: string;
  state?: string;
  region?: null | string;
  lat?: number;
  lon?: number;
  gln?: string;
  countyFipsCode?: null | string;
  customLocationIdentifier?: null | string;
  locationTypeId?: null | string;
  locationLookup?: null | string;
  locationDescription?: null | string;
  organizationId?: number;
  organization?: null | string;
  inventoryReports?: any[]; 
  userProfiles?: any[];
}

export interface OrganizationSettings {
  organizationId?: number;
  priceChangeTolerancePercent?: number;
  isPayingCustomer?: boolean;
  hasPITEnabled?: boolean;
  organization?: null | string;
}

export interface ContactPoint {
		type: number,
		value: string,
}

export interface OrgNodeCode {
	code: string
	name: string
}

export interface FrameworkApplicationResponsesApplicationMessage {
  key: string | null;
  description: string | null;
}

