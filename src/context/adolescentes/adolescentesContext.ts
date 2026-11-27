import { createContext } from 'react';

import type { AdolescentesContextType } from '../../types/context/adolescentes.types';
import type {
  AdolescenteListItem,
  AdolescenteApiDetails,
} from '../../types/api/adolescentes.types';

import type { AdolescentesFormData } from '../../services/adolescentes';

export const AdolescentesContext = createContext<AdolescentesContextType<
  AdolescenteListItem,
  AdolescenteApiDetails,
  AdolescentesFormData
> | null>(null);
