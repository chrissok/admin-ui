/* eslint-disable */
/* tslint:disable */


export interface FiltersUserFiltersCommandsCreateUserFilterModelsCreateCostListUserFilterRequest {
  /** @format int32 */
  id: number;
  onlySelectedActiveIngredientsMode: boolean;
  activeIngredients: string[] | null;
  /** @format date */
  date: string | null;
  /** @format int32 */
  programYear: number | null;
  /** @format int32 */
  territoryId: number | null;
  /** @format int32 */
  locationId: number | null;
  /** @format int32 */
  featureLabelId: number | null;
  /** @format int32 */
  manufacturerId: number | null;
  /** @format int32 */
  supplierId: number | null;
  standardUOM: boolean | null;
  /** @format int32 */
  segmentId: number | null;
  validPricesToday: boolean;
  usePriorYearToDetermineNets: boolean;
  searchText: string | null;
  productType: string | null;
  costOfMoneyMode: FiltersUserFiltersCommandsCreateUserFilterModelsCostOfMoneyModeEnum | null;
  costViewMode: string | null;
  name: string | null;
}


export interface ApiResponseFiltersUserFiltersCostListsQueriesGetUserCostListFiltersGetUserCostListFiltersQueryResponse {
  status: string | null;
  succeeded: boolean;
  /** @format date-time */
  dateTimeUtc: string;
  errors: FrameworkApplicationResponsesApplicationMessage[] | null;
  messages: FrameworkApplicationResponsesApplicationMessage[] | null;
  data: FiltersUserFiltersCostListsQueriesGetUserCostListFiltersGetUserCostListFiltersQueryResponse | null;
}


export interface FrameworkWebResponsesApiResponse {
  status: string | null;
  succeeded: boolean;
  /** @format date-time */
  dateTimeUtc: string;
  errors: FrameworkApplicationResponsesApplicationMessage[] | null;
  messages: FrameworkApplicationResponsesApplicationMessage[] | null;
}


export enum FiltersUserFiltersCommandsCreateUserFilterModelsCostOfMoneyModeEnum {
  BasePrice = 'BasePrice',
  Monthly = 'Monthly',
}


export interface FrameworkApplicationResponsesApplicationMessage {
  key: string | null;
  description: string | null;
}


export interface FiltersUserFiltersCostListsQueriesGetUserCostListFiltersGetUserCostListFiltersQueryResponse {
  filters:
    | FiltersUserFiltersCostListsQueriesGetUserCostListFiltersGetUserCostListFiltersQueryUserFilter[]
    | null;
}


export interface FiltersUserFiltersCostListsQueriesGetUserCostListFiltersGetUserCostListFiltersQueryUserFilter {
  /** @format int32 */
  id: number;
  name: string | null;
  values: FiltersUserFiltersCostListsQueriesGetUserCostListFiltersGetUserCostListFiltersQueryCostListFilter | null;
}


export interface FiltersUserFiltersCostListsQueriesGetUserCostListFiltersGetUserCostListFiltersQueryCostListFilter {
  /** @format int32 */
  id: number | null;
  onlySelectedActiveIngredientsMode: boolean | null;
  activeIngredients: string[] | null;
  /** @format date */
  date: string | null;
  /** @format int32 */
  programYear: number | null;
  /** @format int32 */
  territoryId: number | null;
  /** @format int32 */
  locationId: number | null;
  /** @format int32 */
  featureLabelId: number | null;
  /** @format int32 */
  manufacturerId: number | null;
  /** @format int32 */
  supplierId: number | null;
  /** @format int32 */
  segmentId: number | null;
  standardUom: boolean | null;
  validPricesToday: boolean | null;
  usePriorYearToDetermineNets: boolean | null;
  searchText: string | null;
  productType: string | null;
  costOfMoneyMode: FiltersUserFiltersCostListsQueriesGetUserCostListFiltersGetUserCostListFiltersQueryCostOfMoneyModeEnum | null;
  costViewMode: string | null;
}


export enum FiltersUserFiltersCostListsQueriesGetUserCostListFiltersGetUserCostListFiltersQueryCostOfMoneyModeEnum {
  BasePrice = 'BasePrice',
  Monthly = 'Monthly',
}

