import api from '../api';
import escolaServices, { type EscolaFormData } from '../escolas';

import axios, { AxiosError } from 'axios';
import type { ErrorResponse } from '../../types/services/global.types';

jest.mock('../api', () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
    post: jest.fn(),
    put: jest.fn(),
    delete: jest.fn(),
  },
}));

beforeEach(() => {
  jest.clearAllMocks();
});

const mockedApi = api as jest.Mocked<typeof api>;

describe('escolasService', () => {
  const requestError = new Error('Erro na requisição');

  const createAxiosError = (message: string, status = 400) =>
    new AxiosError<ErrorResponse>(
      `Request failed with status code ${status}`,
      'ERR_BAD_REQUEST',
      undefined,
      undefined,
      {
        data: {
          message,
        },
        status,
        statusText: 'Bad Request',
        headers: {},
        config: {
          headers: new axios.AxiosHeaders(),
        },
      }
    );

  const escolasListInfo = {
    content: [
      {
        idEscola: 1,
        nome: 'E.E. Dom Henrique Mourão',
      },
      {
        idEscola: 2,
        nome: 'E.M. Prof. Maria José',
      },
    ],
    totalPages: 1,
  };

  const escolaInfo = {
    idEscola: 1,
    nome: 'E.E. Dom Henrique Mourão',
    tipo: 'Pública',
    endereco: {
      idEndereco: 10,
      cep: '16430-548',
      logradouro: 'Rua Helena Lucas Franco da Rocha',
      numero: '123',
      complemento: 'Prédio A',
      bairro: 'Martiniano Cruz',
      cidade: 'Guaiçara',
      estado: 'SP',
      territorio: 'Território 1',
    },
  };

  const dataForm: EscolaFormData = {
    data: '2026-01-15',
    nome: 'E.E. Dom Henrique Mourão',
    tipo: 'Pública',
    cep: '16430-548',
    logradouro: 'Rua Helena Lucas Franco da Rocha',
    numero: '123',
    complemento: 'Prédio A',
    bairro: 'Martiniano Cruz',
    cidade: 'Guaiçara',
    estado: 'SP',
  };

  describe('get e getById', () => {
    it('deve retornar uma lista paginada com as escolas', async () => {
      mockedApi.get.mockResolvedValueOnce({ data: escolasListInfo });

      const result = await escolaServices.get(0);

      expect(mockedApi.get).toHaveBeenCalledTimes(1);
      expect(mockedApi.get).toHaveBeenCalledWith('/escolas', {
        params: {
          page: 0,
        },
      });

      expect(result).toEqual({
        success: true,
        data: escolasListInfo,
      });
    });

    it('deve usar página 1 como padrão quando pageCurrent for undefined', async () => {
      mockedApi.get.mockResolvedValueOnce({ data: escolasListInfo });

      const result = await escolaServices.get(undefined as unknown as number);

      expect(mockedApi.get).toHaveBeenCalledTimes(1);
      expect(mockedApi.get).toHaveBeenCalledWith('/escolas', {
        params: {
          page: 1,
        },
      });

      expect(result).toEqual({
        success: true,
        data: escolasListInfo,
      });
    });

    it('deve retornar um erro quando falhar a busca por escolas', async () => {
      mockedApi.get.mockRejectedValueOnce(requestError);

      const result = await escolaServices.get(1);

      expect(mockedApi.get).toHaveBeenCalledTimes(1);

      expect(result).toEqual({
        success: false,
        message: 'Erro ao buscar escolas',
      });
    });

    it('deve retornar a mensagem da API quando ocorrer AxiosError ao buscar escolas', async () => {
      mockedApi.get.mockRejectedValueOnce(
        createAxiosError('Erro interno ao listar escolas.', 500)
      );

      const result = await escolaServices.get(1);

      expect(mockedApi.get).toHaveBeenCalledTimes(1);

      expect(result).toEqual({
        success: false,
        message: 'Erro interno ao listar escolas.',
      });
    });

    it('deve retornar os detalhes de uma escola', async () => {
      mockedApi.get.mockResolvedValueOnce({ data: escolaInfo });

      const result = await escolaServices.getById('1');

      expect(mockedApi.get).toHaveBeenCalledTimes(1);
      expect(mockedApi.get).toHaveBeenCalledWith('/escolas/1');

      expect(result).toEqual({
        success: true,
        data: escolaInfo,
      });
    });

    it('deve retornar um erro quando falhar a busca por uma escola', async () => {
      mockedApi.get.mockRejectedValueOnce(requestError);

      const result = await escolaServices.getById('1');

      expect(mockedApi.get).toHaveBeenCalledTimes(1);

      expect(result).toEqual({
        success: false,
        message: 'Erro ao buscar escola',
      });
    });

    it('deve retornar a mensagem da API quando ocorrer AxiosError ao buscar escola por ID', async () => {
      mockedApi.get.mockRejectedValueOnce(
        createAxiosError('Escola não encontrada.', 404)
      );

      const result = await escolaServices.getById('999');

      expect(mockedApi.get).toHaveBeenCalledTimes(1);

      expect(result).toEqual({
        success: false,
        message: 'Escola não encontrada.',
      });
    });
  });

  describe('add', () => {
    it('deve retornar success true ao cadastrar uma escola', async () => {
      mockedApi.post.mockResolvedValueOnce({ data: escolaInfo });

      const result = await escolaServices.add(dataForm);

      expect(mockedApi.post).toHaveBeenCalledTimes(1);
      expect(mockedApi.post).toHaveBeenCalledWith('/escolas', {
        nome: dataForm.nome,
        tipo: dataForm.tipo,
        endereco: {
          cep: dataForm.cep,
          logradouro: dataForm.logradouro,
          numero: dataForm.numero,
          complemento: dataForm.complemento,
          bairro: dataForm.bairro,
          cidade: dataForm.cidade,
          estado: dataForm.estado,
        },
      });

      expect(result).toEqual({ success: true });
    });

    it('deve enviar complemento como null quando estiver vazio ao cadastrar', async () => {
      mockedApi.post.mockResolvedValueOnce({ data: escolaInfo });

      const result = await escolaServices.add({
        ...dataForm,
        complemento: '',
      });

      expect(mockedApi.post).toHaveBeenCalledTimes(1);
      expect(mockedApi.post).toHaveBeenCalledWith('/escolas', {
        nome: dataForm.nome,
        tipo: dataForm.tipo,
        endereco: {
          cep: dataForm.cep,
          logradouro: dataForm.logradouro,
          numero: dataForm.numero,
          complemento: null,
          bairro: dataForm.bairro,
          cidade: dataForm.cidade,
          estado: dataForm.estado,
        },
      });

      expect(result).toEqual({ success: true });
    });

    it('deve retornar a mensagem da API quando a escola já foi cadastrada', async () => {
      mockedApi.post.mockRejectedValueOnce(
        createAxiosError('Escola já cadastrada.', 409)
      );

      const result = await escolaServices.add(dataForm);

      expect(mockedApi.post).toHaveBeenCalledTimes(1);

      expect(result).toEqual({
        success: false,
        message: 'Escola já cadastrada.',
      });
    });

    it('deve retornar um erro quando falhar ao cadastrar uma escola', async () => {
      mockedApi.post.mockRejectedValueOnce(requestError);

      const result = await escolaServices.add(dataForm);

      expect(mockedApi.post).toHaveBeenCalledTimes(1);

      expect(result).toEqual({
        success: false,
        message: 'Erro ao adicionar escola',
      });
    });
  });

  describe('put', () => {
    it('deve retornar success true ao atualizar uma escola', async () => {
      mockedApi.put.mockResolvedValueOnce({ data: escolaInfo });

      const result = await escolaServices.put('1', dataForm);

      expect(mockedApi.put).toHaveBeenCalledTimes(1);
      expect(mockedApi.put).toHaveBeenCalledWith('/escolas/1', {
        nome: dataForm.nome,
        tipo: dataForm.tipo,
        endereco: {
          cep: dataForm.cep,
          logradouro: dataForm.logradouro,
          numero: dataForm.numero,
          complemento: dataForm.complemento,
          bairro: dataForm.bairro,
          cidade: dataForm.cidade,
          estado: dataForm.estado,
        },
      });

      expect(result).toEqual({ success: true });
    });

    it('deve enviar complemento como null quando estiver vazio ao atualizar', async () => {
      mockedApi.put.mockResolvedValueOnce({ data: escolaInfo });

      const result = await escolaServices.put('1', {
        ...dataForm,
        complemento: null,
      });

      expect(mockedApi.put).toHaveBeenCalledTimes(1);
      expect(mockedApi.put).toHaveBeenCalledWith('/escolas/1', {
        nome: dataForm.nome,
        tipo: dataForm.tipo,
        endereco: {
          cep: dataForm.cep,
          logradouro: dataForm.logradouro,
          numero: dataForm.numero,
          complemento: null,
          bairro: dataForm.bairro,
          cidade: dataForm.cidade,
          estado: dataForm.estado,
        },
      });

      expect(result).toEqual({ success: true });
    });

    it('deve retornar a mensagem da API quando ocorrer AxiosError ao atualizar uma escola', async () => {
      mockedApi.put.mockRejectedValueOnce(
        createAxiosError('Escola não encontrada.', 404)
      );

      const result = await escolaServices.put('1', dataForm);

      expect(mockedApi.put).toHaveBeenCalledTimes(1);

      expect(result).toEqual({
        success: false,
        message: 'Escola não encontrada.',
      });
    });

    it('deve retornar um erro quando falhar ao atualizar uma escola', async () => {
      mockedApi.put.mockRejectedValueOnce(requestError);

      const result = await escolaServices.put('1', dataForm);

      expect(mockedApi.put).toHaveBeenCalledTimes(1);

      expect(result).toEqual({
        success: false,
        message: 'Erro ao atualizar escola',
      });
    });
  });

  describe('del', () => {
    it('deve retornar success true ao deletar uma escola', async () => {
      mockedApi.delete.mockResolvedValueOnce({ data: {} });

      const result = await escolaServices.del(1);

      expect(mockedApi.delete).toHaveBeenCalledTimes(1);
      expect(mockedApi.delete).toHaveBeenCalledWith('/escolas/1');

      expect(result).toEqual({ success: true });
    });

    it('deve retornar a mensagem da API quando ocorrer AxiosError ao deletar uma escola', async () => {
      mockedApi.delete.mockRejectedValueOnce(
        createAxiosError('Não é possível deletar escola vinculada.', 409)
      );

      const result = await escolaServices.del(1);

      expect(mockedApi.delete).toHaveBeenCalledTimes(1);

      expect(result).toEqual({
        success: false,
        message: 'Não é possível deletar escola vinculada.',
      });
    });

    it('deve retornar um erro quando falhar ao deletar uma escola', async () => {
      mockedApi.delete.mockRejectedValueOnce(requestError);

      const result = await escolaServices.del(1);

      expect(mockedApi.delete).toHaveBeenCalledTimes(1);

      expect(result).toEqual({
        success: false,
        message: 'Erro ao deletar escola',
      });
    });
  });
});
