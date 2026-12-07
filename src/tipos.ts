export interface Veiculo {
  readonly id: number;
  modelo: string;
  ano: number;
  quilometragem?: number;
  marca: string;
  vendido: boolean;
  preco: number;
}

export type VeiculoNovo = Omit<Veiculo, 'id'>;
export type VeiculoParcial = Partial<VeiculoNovo>;

export enum StatusHttp {
  OK = 200,
  Criado = 201,
  SemConteudo = 204,
  RequisicaoInvalida = 400,
  NaoEncontrado = 404,
  MetodoNaoPermitido = 405,
  ConteudoMuitoGrande = 413,
  TipoNaoSuportado = 415,
  EntidadeInvalida = 422,
  ErroInterno = 500,
}

export type CampoOrdenacao = 'modelo' | 'preco' | 'vendido';
export type Direcao = 'asc' | 'desc';

export interface FiltrosVeiculo {
  busca?: string;
  precoMin?: number;
  precoMax?: number;
  ordem?: CampoOrdenacao;
  direcao: Direcao;
  pagina: number;
  limite: number;
}

export interface Pagina<T> {
  dados: T[];
  total: number;
  pagina: number;
  limite: number;
}