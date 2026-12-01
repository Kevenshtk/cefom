import type { ServiceError, ServiceSuccess } from './global.types';
import type { AdolescenteApiList, AdolescenteApiDetails } from '../api/adolescentes.types';

export type AdolescenteListResponse =
  | ServiceSuccess<AdolescenteApiList>
  | ServiceError;
export type AdolescenteDetailsResponse =
  | ServiceSuccess<AdolescenteApiDetails>
  | ServiceError;
export type DeleteAdolescenteResponse = { success: true } | ServiceError;

