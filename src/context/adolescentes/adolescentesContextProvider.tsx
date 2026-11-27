import { useCrud } from '../../hooks/useCrud';
import adolescentesServices from '../../services/adolescentes';
import { AdolescentesContext } from './adolescentesContext';

import type { ProviderProps } from '../../types/context/global.types';
import type {
  AdolescenteListItem,
  AdolescenteApiDetails,
} from '../../types/api/adolescentes.types';
import type { AdolescentesFormData } from '../../services/adolescentes';

export const AdolescentesContextProvider = ({ children }: ProviderProps) => {
  const crud = useCrud<AdolescenteListItem, AdolescenteApiDetails, AdolescentesFormData>(
    adolescentesServices
  );

  return (
    <AdolescentesContext.Provider value={crud}>{children}</AdolescentesContext.Provider>
  );
};
