import { Link } from 'react-router-dom';

import alert from '../../../utils/alert';

import ListPageLayout from '../../../components/ListPageLayout';
import DataTable from '../../../components/DataTable';
import Pagination from '../../../components/Pagination';

const Adolescentes = () => {
  const items = [
    {
      idAdolescente: 355,
      nome: 'Beatriz Santos Azevedo',
      cpf: '600.369.792-01',
      situacao: 'Matriculado',
    },
    {
      idAdolescente: 252,
      nome: 'Bianca Cavalcanti Correia',
      cpf: '168.995.350-09',
      situacao: 'Matriculado',
    },
    {
      idAdolescente: 152,
      nome: 'Daniel Silva Costa',
      cpf: '390.533.447-05',
      situacao: 'Matriculado',
    },
    {
      idAdolescente: 2,
      nome: 'João Da Silva',
      cpf: '111.444.777-35',
      situacao: 'Matriculado',
    },
    {
      idAdolescente: 502,
      nome: 'Keven Di Camargo Elpidio',
      cpf: '356.744.948-60',
      situacao: 'Inscrito',
    },
    {
      idAdolescente: 402,
      nome: 'Rebeca Sousa Dias',
      cpf: '488.609.345-08',
      situacao: 'Matriculado',
    },
    {
      idAdolescente: 302,
      nome: 'Vitor Souza Cardoso',
      cpf: '658.384.745-05',
      situacao: 'Matriculado',
    },
  ];

  const handleDelItem = async (id: number) => {
    const result = await alert.delete();

    if (result) remove(id);
  };

  return (
    <ListPageLayout
      title="Lista de Adolescentes"
      createLink="/territorios/cadastro"
    >
      <DataTable<TerritorioListItem>
        data={items}
        columns={[
          { header: 'Nome', accessor: 'nome' },
          { header: 'CPF', accessor: 'cpf' },
          { header: 'Situação', accessor: 'situacao' },
        ]}
        renderActions={(item) => (
          <div className="flex items-center justify-end gap-3">
            <Link
              to={`/territorios/detalhes/${item.idAdolescente}`}
              className="text-primary hover:underline font-medium transition-colors text-sm"
            >
              Detalhes
            </Link>

            <Link
              to={`/territorios/atualizar/${item.idAdolescente}`}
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
        keyField="idTerritorio"
      />

      <Pagination page={1} totalPages={1} />
    </ListPageLayout>
  );
};

export default Adolescentes;
