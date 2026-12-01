import axios from 'axios';
import api from '../api';

import type {
  ServiceError,
  ErrorResponse,
} from '../../types/services/global.types';
import type {
  AdolescenteApiList,
  AdolescenteApiDetails,
} from '../../types/api/adolescentes.types';
import type {
  AdolescenteListResponse,
  AdolescenteDetailsResponse,
  DeleteAdolescenteResponse,
} from '../../types/services/adolescentes.types';

export interface AdolescentesFormData {
  nome: string;
  genero: string;
  dataNascimento: string;
  cidadeNascimento: string;
  estadoNascimento: string;
  paisNascimento: string;
  naturalidade: string;
  estadoCivil: string;
  mae: string;
  pai: string;
  conjuge: string;
}

const handleError = (error: unknown, fallback: string): ServiceError => {
  if (axios.isAxiosError<ErrorResponse>(error)) {
    return {
      success: false,
      message: error.response?.data?.message || fallback,
    };
  }

  return {
    success: false,
    message: fallback,
  };
};

const getAdolescentes = async (
  pageCurrent?: number
): Promise<AdolescenteListResponse> => {
  try {
    const response = await api.get<AdolescenteApiList>('/adolescentes', {
      params: {
        page: pageCurrent ?? 1,
      },
    });
    return { success: true, data: response.data };
  } catch (error) {
    return handleError(error, 'Erro ao buscar adolescentes');
  }
};

const getAdolescenteById = async (
  id: string
): Promise<AdolescenteDetailsResponse> => {
  try {
    const response = await api.get<AdolescenteApiDetails>(`/adolescentes/${id}`);
    return { success: true, data: response.data };
  } catch (error) {
    return handleError(error, 'Erro ao buscar adolescente');
  }
};

/*const addAdolescente = async () => {}

const patchAdolescente = async () => {};*/

const deleteAdolescentes = async (id: number): Promise<DeleteAdolescenteResponse> => {
  try {
    await api.delete(`/adolescentes/${id}`);

    return { success: true };
  } catch (error) {
    return handleError(error, 'Erro ao deletar adolescente');
  }
};

const adolescentesServices = {
  get: getAdolescentes,
  getById: getAdolescenteById,
  /*add: addAdolescente,
  put: patchAdolescente,*/
  del: deleteAdolescentes,
};

export default adolescentesServices;
