import type {
  InscricaoAdolescente,
  InscricaoDocumento,
  InscriacaoEscolaridade,
  InscriacaoTelefone,
  InscricaoApiInfo,
} from './inscricao.types';

import type { EscolaApiEndereco } from './escolas.types';

export interface AdolescenteListItem {
  idAdolescente: number;
  nome: string;
  cpf: string;
  situacao: string;
}

export interface AdolescenteApiList {
  content: AdolescenteListItem[];
  totalPages: number;
}

interface AdolescenteApiInfo extends InscricaoAdolescente {
  cidadeNascimento: string | null;
  estadoNascimento: string | null;
  paisNascimento: string | null;
  naturalidade: string | null;
  estadoCivil: string | null;
  mae: string | null;
  pai: string | null;
  conjuge: string | null;
}

interface AdolescenteApiDocumento extends InscricaoDocumento {
  ctps: string | null;
  rg: string | null;
  dataEmissaoRG: string | null;
  nis: string | null;
  sus: string | null;
  tituloEleitor: string | null;
  zonaTE: string | null;
  secaoTE: string | null;
  cnh: string | null;
  categoriaCNH: string | null;
  reservista: string | null;
}

interface AdolescenteApiEndereco extends EscolaApiEndereco {
  tipoResidencia: string | null;
}

export interface AdolescenteApiDetails {
  adolescente: AdolescenteApiInfo;
  documento: AdolescenteApiDocumento;
  endereco: AdolescenteApiEndereco;
  escolaridade: InscriacaoEscolaridade;
  telefones: {
    telefoneAdolescente: InscriacaoTelefone;
    telefoneResponsavel: InscriacaoTelefone;
    telefoneExtra?: InscriacaoTelefone;
  };
  emailAdolescente: string | null;
  caracteristica: string | null;
  dadosSocial: string | null;
  familiares: {
    responsavel: string | null;
    familiares: string[];
  };
  inscricao: InscricaoApiInfo;
  matricula: string | null;
}
