import type { EscolaApiEndereco, EscolaListItem } from './escolas.types';
import type { CpfStatus } from '../cpf.types';

export interface InscricaoFoto {
  IdFotoAdolescente: number;
  nomeArquivo: string;
  tipoArquivo: string;
  tamanho: number;
  fileDownloadUri: string;
}

export interface InscricaoDocumento {
  idDocumento: number;
  cpf: string;
}

export interface InscricaoAdolescente {
  idAdolescente: number;
  nome: string;
  genero: string;
  dataNascimento: string;
  idade: number;
  situacao: string;
}

export interface InscriacaoEscolaridade {
  idEscolaridade: number;
  escola: EscolaListItem;
  serie: string;
  periodo: string;
  raEscolar: string;
  curso: string;
}

export interface InscricaoApiInfo {
  dataInscricao: string;
  dataFinalizacao: string | null;
  foto: InscricaoFoto;
  idInscricao: number;
  motivoFinalizacao: string | null;
  numInscricao: number;
  observacao: string | null;
}

export interface InscriacaoTelefone {
  idTelefone: number;
  numero: string;
  titular: string;
}

export interface InscricaoListItem {
  idInscricao: number;
  numInscricao: number;
  observacao: string;
  dataInscricao: string;
  dataFinalizacao: string | null;
  motivoFinalizacao: string | null;
  foto: InscricaoFoto;
  documento: InscricaoDocumento;
  adolescente: InscricaoAdolescente;
  endereco: EscolaApiEndereco;
  escolaridade: InscriacaoEscolaridade;
  telefones: {
    telefoneAdolescente: InscriacaoTelefone;
    telefoneResponsavel: InscriacaoTelefone;
    telefoneExtra?: InscriacaoTelefone;
  };
}

export interface InscricaoApiStatus {
  status: CpfStatus;
  dadosUltimaInscricao: {
    inscricao: number | null; // talvez possa ser o ID da inscrição
    documento: InscricaoDocumento;
    adolescente: InscricaoAdolescente;
    endereco: EscolaApiEndereco;
    escolaridade: InscriacaoEscolaridade;
    telefones: {
      telefoneAdolescente: InscriacaoTelefone;
      telefoneResponsavel: InscriacaoTelefone;
      telefoneExtra?: InscriacaoTelefone;
    };
  };
}

export interface InscricaoApiDetails {
  adolescente: InscricaoAdolescente;
  documento: InscricaoDocumento;
  endereco: EscolaApiEndereco;
  escolaridade: InscriacaoEscolaridade;
  instricao: InscricaoApiInfo;
  telefones: {
    telefoneAdolescente: InscriacaoTelefone;
    telefoneResponsavel: InscriacaoTelefone;
    telefoneExtra?: InscriacaoTelefone;
  };
}
