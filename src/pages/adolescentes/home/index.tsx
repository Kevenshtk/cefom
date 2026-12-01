import { Link } from 'react-router-dom';

import { useAdolescentesContext } from '../../../hooks/useAdolescentesContext';

import alert from '../../../utils/alert';

import ListPageLayout from '../../../components/ListPageLayout';
import DataTable from '../../../components/DataTable';
import Pagination from '../../../components/Pagination';

import type { AdolescenteListItem } from '../../../types/api/adolescentes.types';

const Adolescentes = () => {
const { items, remove, page, setPage, totalPages } =
    useAdolescentesContext();

  const handleDelItem = async (id: number) => {
    const result = await alert.delete();

    if (result) remove(id);
  };

  return (
    <ListPageLayout
      title="Lista de Adolescentes"
      createLink="/territorios/cadastro"
    >
      <DataTable<AdolescenteListItem>
        data={items}
        columns={[
          { header: 'Nome', accessor: 'nome' },
          { header: 'CPF', accessor: 'cpf' },
          { header: 'Situação', accessor: 'situacao' },
        ]}
        renderActions={(item) => (
          <div className="flex items-center justify-end gap-3">
            <Link
              to={`/adolescente/detalhes/${item.idAdolescente}`}
              className="text-primary hover:underline font-medium transition-colors text-sm"
            >
              Detalhes
            </Link>

            <Link
              to={`/adolescente/atualizar/${item.idAdolescente}`}
              className="text-text-secondary hover:text-text-primary transition-colors text-sm"
            >
              Editar
            </Link>

            <button
              onClick={() => handleDelItem(item.idAdolescente)}
              className="text-red-500 hover:text-red-700 transition-colors text-sm font-medium"
            >
              Deletar
            </button>
          </div>
        )}
        keyField="idAdolescente"
      />

      <Pagination page={page} totalPages={totalPages} setPage={setPage}/>
    </ListPageLayout>
  );
};

export default Adolescentes;
