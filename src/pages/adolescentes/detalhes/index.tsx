import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../../components/Button';

type MainTab = 'dadosPessoais' | 'inscricao' | 'matricula';
type SubTab =
  | 'documentos'
  | 'endereco'
  | 'escolaridade'
  | 'contatos'
  | 'caracteristicas'
  | 'dadosSociais'
  | 'familiares';

interface DetailFieldProps {
  label: string;
  value?: string | number | null;
  className?: string;
}

const DetailField = ({ label, value, className = '' }: DetailFieldProps) => (
  <div className={`flex flex-col mb-4 ${className}`}>
    <span className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1">
      {label}
    </span>
    <span className="text-sm font-medium text-text-primary">
      {value || '-'}
    </span>
  </div>
);

const mockAdolescente = {
  idAdolescente: 1,
  nome: 'João Pedro da Silva',
  genero: 'Masculino',
  dataNascimento: '15/05/2009',
  idade: 17,
  situacao: 'Ativo',
  fotoUrl: null as string | null,

  dadosPessoais: {
    localNascimento: 'Guaiçara / SP',
    naturalidade: 'Brasileira',
    estadoCivil: 'Solteiro',
    nomeMae: 'Maria Aparecida da Silva',
    nomePai: 'José Carlos da Silva',
    nomeConjuge: null as string | null,
  },

  documentos: {
    cpf: '123.456.789-00',
    rg: '12.345.678-9',
    dataEmissaoRg: '10/03/2023',
    ctps: '1234567 / 0010-SP',
    nisPis: '123.45678.90-1',
    cartaoSus: '700 0000 0000 0001',
    tituloEleitor: '0000 0000 0000',
    zonaTituloEleitor: '065',
    secaoTituloEleitor: '0120',
    cnh: null as string | null,
    categoriaCnh: null as string | null,
    reservista: null as string | null,
  },

  endereco: {
    cep: '16430-000',
    logradouro: 'Rua Helena Lucas Franco da Rocha',
    numero: '123',
    complemento: 'Casa',
    bairro: 'Martiniano Cruz',
    cidade: 'Guaiçara',
    estado: 'SP',
    tipoResidencia: 'Própria',
    territorio: 'Território 1',
  },

  escolaridade: {
    escola: 'E.E. Dom Henrique Mourão',
    serie: '2º Ano - Ensino Médio',
    periodo: 'Manhã',
    raEscolar: '000123456789-SP',
    curso: 'Ensino Médio Regular',
  },

  contatos: {
    telAdolescente: '(14) 99999-1111',
    telResponsavel: '(14) 99999-2222',
    telExtra: '(14) 3547-0000',
    email: 'joao.silva@email.com',
  },

  caracteristicas: {
    corOlhos: 'Castanhos',
    corCabelo: 'Preto',
    corPele: 'Parda',
    peso: '64 kg',
    altura: '1,73 m',
    habilidade: 'Informática básica e desenho',
  },

  dadosSociais: {
    obsComportamento: 'Não',
    encaminhadoOrgao: 'Sim, CRAS Guaiçara',
    rendaExtra: 'Sim, Bolsa Família - R$ 600,00',
    problemaSaude: 'Não',
    tomaMedicamento: 'Não',
    outraEntidade: 'Não',
    rendaFamiliar: 'R$ 2.100,00',
    composicaoFamiliar: '4 pessoas',
  },

  familiares: [
    {
      id: 1,
      nome: 'Maria Aparecida da Silva',
      parentesco: 'Mãe',
      idade: 42,
      escolaridade: 'Ensino Médio Completo',
      profissao: 'Auxiliar de Limpeza',
      localTrabalho: 'Prefeitura Municipal',
      renda: 'R$ 1.500,00',
    },
    {
      id: 2,
      nome: 'José Carlos da Silva',
      parentesco: 'Pai',
      idade: 45,
      escolaridade: 'Ensino Fundamental Completo',
      profissao: 'Pedreiro',
      localTrabalho: 'Autônomo',
      renda: 'R$ 1.800,00',
    },
  ],
};

const SUB_TABS: { id: SubTab; label: string }[] = [
  { id: 'documentos', label: 'Documentos' },
  { id: 'endereco', label: 'Endereço' },
  { id: 'escolaridade', label: 'Escolaridade' },
  { id: 'contatos', label: 'Contatos' },
  { id: 'caracteristicas', label: 'Características' },
  { id: 'dadosSociais', label: 'Dados Sociais' },
  { id: 'familiares', label: 'Familiares' },
];

const MAIN_TABS: { id: MainTab; label: string }[] = [
  { id: 'dadosPessoais', label: 'Dados Pessoais' },
  { id: 'inscricao', label: 'Inscrição' },
  { id: 'matricula', label: 'Matrícula' },
];

const UpdateButton = ({ label = 'Atualizar', onClick }: { label?: string; onClick?: () => void }) => (
  <Button type="button" onClick={onClick} className="text-sm">
    <i className="fa-solid fa-pen mr-2" />
    {label}
  </Button>
);

const DetalhesAdolescentes = () => {
  const [activeMainTab, setActiveMainTab] = useState<MainTab>('dadosPessoais');
  const [activeSubTab, setActiveSubTab] = useState<SubTab>('documentos');

  const data = mockAdolescente;

  const renderSubTabContent = () => {
    switch (activeSubTab) {
      case 'documentos':
        return (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-3 mb-5">
              <h3 className="text-base font-semibold text-text-primary">Documentos</h3>
              <UpdateButton />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6">
              <DetailField label="CPF" value={data.documentos.cpf} />
              <DetailField label="RG" value={data.documentos.rg} />
              <DetailField label="Data de Emissão do RG" value={data.documentos.dataEmissaoRg} />
              <DetailField label="CTPS" value={data.documentos.ctps} />
              <DetailField label="NIS/PIS" value={data.documentos.nisPis} />
              <DetailField label="Cartão do SUS" value={data.documentos.cartaoSus} />
              <DetailField label="Título de Eleitor" value={data.documentos.tituloEleitor} />
              <DetailField label="Zona Título de Eleitor" value={data.documentos.zonaTituloEleitor} />
              <DetailField label="Seção Título de Eleitor" value={data.documentos.secaoTituloEleitor} />
              <DetailField label="CNH" value={data.documentos.cnh} />
              <DetailField label="Categoria CNH" value={data.documentos.categoriaCnh} />
              <DetailField label="Reservista" value={data.documentos.reservista} />
            </div>
          </div>
        );

      case 'endereco':
        return (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-3 mb-5">
              <h3 className="text-base font-semibold text-text-primary">Endereço</h3>
              <UpdateButton />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6">
              <DetailField label="CEP" value={data.endereco.cep} />
              <DetailField label="Logradouro" value={data.endereco.logradouro} />
              <DetailField label="Número" value={data.endereco.numero} />
              <DetailField label="Complemento" value={data.endereco.complemento} />
              <DetailField label="Bairro" value={data.endereco.bairro} />
              <DetailField label="Cidade" value={data.endereco.cidade} />
              <DetailField label="Estado" value={data.endereco.estado} />
              <DetailField label="Tipo de Residência" value={data.endereco.tipoResidencia} />
              <DetailField label="Território" value={data.endereco.territorio} />
            </div>
          </div>
        );

      case 'escolaridade':
        return (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-3 mb-5">
              <h3 className="text-base font-semibold text-text-primary">Escolaridade</h3>
              <UpdateButton />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6">
              <DetailField label="Escola" value={data.escolaridade.escola} />
              <DetailField label="Série" value={data.escolaridade.serie} />
              <DetailField label="Período" value={data.escolaridade.periodo} />
              <DetailField label="RA Escolar" value={data.escolaridade.raEscolar} />
              <DetailField label="Curso" value={data.escolaridade.curso} />
            </div>
          </div>
        );

      case 'contatos':
        return (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-3 mb-5">
              <h3 className="text-base font-semibold text-text-primary">Contatos</h3>
              <UpdateButton />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
              <DetailField label="Telefone Adolescente" value={data.contatos.telAdolescente} />
              <DetailField label="Telefone Responsável" value={data.contatos.telResponsavel} />
              <DetailField label="Telefone Extra" value={data.contatos.telExtra} />
              <DetailField label="Email" value={data.contatos.email} />
            </div>
          </div>
        );

      case 'caracteristicas':
        return (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-3 mb-5">
              <h3 className="text-base font-semibold text-text-primary">Características</h3>
              <UpdateButton />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6">
              <DetailField label="Cor dos Olhos" value={data.caracteristicas.corOlhos} />
              <DetailField label="Cor do Cabelo" value={data.caracteristicas.corCabelo} />
              <DetailField label="Cor da Pele" value={data.caracteristicas.corPele} />
              <DetailField label="Peso" value={data.caracteristicas.peso} />
              <DetailField label="Altura" value={data.caracteristicas.altura} />
              <DetailField label="Habilidade" value={data.caracteristicas.habilidade} />
            </div>
          </div>
        );

      case 'dadosSociais':
        return (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-3 mb-5">
              <h3 className="text-base font-semibold text-text-primary">Dados Sociais</h3>
              <UpdateButton />
            </div>
            <div className="grid grid-cols-1 gap-x-6">
              <DetailField
                label="O responsável tem alguma observação sobre o comportamento do adolescente? Se sim, qual?"
                value={data.dadosSociais.obsComportamento}
              />
              <DetailField
                label="O adolescente foi encaminhado por algum órgão? Como CREAS ou CRAS? Se sim, qual?"
                value={data.dadosSociais.encaminhadoOrgao}
              />
              <DetailField
                label="A família recebe alguma renda extra? Como pensão ou benefício do governo? Se sim, qual e qual valor?"
                value={data.dadosSociais.rendaExtra}
              />
              <DetailField
                label="O adolescente tem algum problema de saúde? Se sim, qual?"
                value={data.dadosSociais.problemaSaude}
              />
              <DetailField
                label="O adolescente toma algum medicamento? Se sim, qual?"
                value={data.dadosSociais.tomaMedicamento}
              />
              <DetailField
                label="O adolescente já frequentou outra entidade? Se sim, qual?"
                value={data.dadosSociais.outraEntidade}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 mt-2">
              <DetailField label="Renda Familiar" value={data.dadosSociais.rendaFamiliar} />
              <DetailField label="Composição Familiar" value={data.dadosSociais.composicaoFamiliar} />
            </div>
          </div>
        );

      case 'familiares':
        return (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-3 mb-5">
              <h3 className="text-base font-semibold text-text-primary">Familiares</h3>
              <UpdateButton />
            </div>
            <div className="overflow-x-auto bg-surface shadow-sm rounded-lg border border-border">
              <table className="w-full text-left border-collapse">
                <thead className="bg-surface-2 text-text-secondary border-b border-border">
                  <tr>
                    <th className="px-4 py-3 font-medium text-sm">Nome</th>
                    <th className="px-4 py-3 font-medium text-sm">Parentesco</th>
                    <th className="px-4 py-3 font-medium text-sm">Idade</th>
                    <th className="px-4 py-3 font-medium text-sm">Escolaridade</th>
                    <th className="px-4 py-3 font-medium text-sm">Profissão</th>
                    <th className="px-4 py-3 font-medium text-sm">Local de Trabalho</th>
                    <th className="px-4 py-3 font-medium text-sm">Renda</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-text-primary">
                  {data.familiares.map((familiar) => (
                    <tr key={familiar.id} className="hover:bg-surface-2 transition-colors">
                      <td className="px-4 py-3 whitespace-nowrap text-sm">{familiar.nome}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm">{familiar.parentesco}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm">{familiar.idade}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm">{familiar.escolaridade}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm">{familiar.profissao}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm">{familiar.localTrabalho}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm">{familiar.renda}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="max-w-4xl mx-auto w-full">
      <Link
        to="/adolescentes"
        className="inline-flex items-center gap-2 mb-6 text-sm font-medium text-text-secondary hover:text-primary transition-colors"
      >
        <i className="fa-solid fa-arrow-left" /> Voltar
      </Link>

      <div className="bg-surface p-6 sm:p-8 rounded-lg shadow-sm border border-border">
        {/* Identificação */}
        <h2 className="text-lg font-semibold text-text-primary border-b border-border pb-2 mb-6">
          Identificação
        </h2>

        <div className="flex flex-col-reverse sm:flex-row justify-between gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 flex-1">
            <DetailField label="ID" value={data.idAdolescente} />
            <DetailField label="Nome" value={data.nome} />
            <DetailField label="Gênero" value={data.genero} />
            <DetailField label="Data de Nascimento" value={data.dataNascimento} />
            <DetailField label="Idade" value={`${data.idade} anos`} />
            <DetailField label="Situação" value={data.situacao} />
          </div>

          <div className="flex justify-center sm:justify-end flex-shrink-0">
            <div className="w-32 h-40 rounded-md border border-border bg-surface-2 flex items-center justify-center overflow-hidden">
              {data.fotoUrl ? (
                <img
                  src={data.fotoUrl}
                  alt={data.nome}
                  className="w-full h-full object-cover"
                />
              ) : (
                <i className="fa-solid fa-user text-4xl text-text-secondary" />
              )}
            </div>
          </div>
        </div>

        {/* Navegação principal: Dados Pessoais / Inscrição / Matrícula */}
        <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-border">
          {MAIN_TABS.map((tab) => (
            <Button
              key={tab.id}
              variant={activeMainTab === tab.id ? 'primary' : 'secondary'}
              onClick={() => setActiveMainTab(tab.id)}
              className="text-sm"
            >
              {tab.label}
            </Button>
          ))}
        </div>

        {/* Conteúdo da aba principal */}
        {activeMainTab === 'dadosPessoais' && (
          <section className="mt-8">
            <h2 className="text-lg font-semibold text-text-primary border-b border-border pb-2 mb-6">
              Dados Pessoais
            </h2>

            <div className="border border-border rounded-lg p-5 sm:p-6 bg-background/50">
              <div className="flex justify-start mb-6">
                <UpdateButton />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
                <DetailField
                  label="Local de Nascimento"
                  value={data.dadosPessoais.localNascimento}
                />
                <DetailField
                  label="Naturalidade"
                  value={data.dadosPessoais.naturalidade}
                />
                <DetailField
                  label="Estado Civil"
                  value={data.dadosPessoais.estadoCivil}
                />
                <DetailField
                  label="Nome da Mãe"
                  value={data.dadosPessoais.nomeMae}
                />
                <DetailField
                  label="Nome do Pai"
                  value={data.dadosPessoais.nomePai}
                />
                <DetailField
                  label="Nome do Cônjuge"
                  value={data.dadosPessoais.nomeConjuge}
                />
              </div>

              {/* Sub-abas de Dados Pessoais */}
              <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-border">
                {SUB_TABS.map((subTab) => (
                  <Button
                    key={subTab.id}
                    variant={activeSubTab === subTab.id ? 'primary' : 'secondary'}
                    onClick={() => setActiveSubTab(subTab.id)}
                    className="text-sm"
                  >
                    {subTab.label}
                  </Button>
                ))}
              </div>

              {/* Conteúdo da sub-aba ativa */}
              <div className="mt-6 bg-surface p-5 rounded-md border border-border">
                {renderSubTabContent()}
              </div>
            </div>
          </section>
        )}

        {activeMainTab === 'inscricao' && (
          <section className="mt-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-2 mb-6">
              <h2 className="text-lg font-semibold text-text-primary">Inscrição</h2>
              <UpdateButton />
            </div>
            <div className="border border-border rounded-lg p-5 sm:p-6 bg-background/50">
              <p className="text-sm text-text-secondary">
                Seção de inscrição em desenvolvimento (dados mockados pendentes).
              </p>
            </div>
          </section>
        )}

        {activeMainTab === 'matricula' && (
          <section className="mt-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-2 mb-6">
              <h2 className="text-lg font-semibold text-text-primary">Matrícula</h2>
              <UpdateButton />
            </div>
            <div className="border border-border rounded-lg p-5 sm:p-6 bg-background/50">
              <p className="text-sm text-text-secondary">
                Seção de matrícula em desenvolvimento (dados mockados pendentes).
              </p>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default DetalhesAdolescentes;
