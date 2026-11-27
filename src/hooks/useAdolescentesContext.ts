import { useContext } from 'react';
import { AdolescentesContext } from '../context/adolescentes/adolescentesContext';

export function useAdolescentesContext() {
  const context = useContext(AdolescentesContext);

  if (!context) {
    throw new Error(
      'useAdolescentesContext deve ser usado dentro de AdolescentesContextProvider'
    );
  }

  return context;
}
