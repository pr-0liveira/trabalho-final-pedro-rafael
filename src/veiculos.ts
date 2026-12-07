import { FiltrosVeiculo, Pagina, Veiculo, VeiculoNovo, VeiculoParcial } from './tipos';

const veiculos: Veiculo[] = [
  { id: 1, modelo: 'civic', ano: 2007, quilometragem: 16000, marca: 'honda', vendido: false, preco: 50000 },
  { id: 2, modelo: 'golf', ano: 2016, quilometragem: 45500, marca: 'volkswagen', vendido: false, preco: 65000 },
  { id: 3, modelo: 'corolla', ano: 2020, quilometragem: 32000, marca: 'toyota', vendido: false, preco: 95000 },
  { id: 4, modelo: 'onix', ano: 2022, quilometragem: 18000, marca: 'chevrolet', vendido: false, preco: 72000 },
  { id: 5, modelo: 'hb20', ano: 2019, quilometragem: 54000, marca: 'hyundai', vendido: true, preco: 58000 },
  { id: 6, modelo: 'argo', ano: 2021, quilometragem: 25000, marca: 'fiat', vendido: false, preco: 68000 }
];

let proximoId = 7;

export function listar(): Veiculo[] {
  return veiculos;
}

export function buscar(id: number): Veiculo | undefined {
  return veiculos.find((item) => item.id === id);
}

export function criar(dados: VeiculoNovo): Veiculo {
  const novo: Veiculo = { id: proximoId++, ...dados };
  veiculos.push(novo);
  return novo;
}

export function atualizar(id: number, dados: VeiculoParcial): Veiculo | undefined {
  const existente = buscar(id);
  if (!existente) return undefined;

  const atualizado: Veiculo = { ...existente, ...dados, id };
  const indice = veiculos.indexOf(existente);
  veiculos[indice] = atualizado;
  return atualizado;
}

export function substituir(id: number, dados: VeiculoNovo): Veiculo | undefined {
  const indice = veiculos.findIndex((item) => item.id === id);
  if (indice === -1) return undefined;

  const substituido: Veiculo = { id, ...dados };
  veiculos[indice] = substituido;
  return substituido;
}

export function remover(id: number): boolean {
  const indice = veiculos.findIndex((item) => item.id === id);
  if (indice === -1) return false;

  veiculos.splice(indice, 1);
  return true;
}

export function pesquisar(filtros: FiltrosVeiculo): Pagina<Veiculo> {
  const resultado = veiculos.filter((veiculo) => {
    if (filtros.busca && !veiculo.modelo.toLowerCase().includes(filtros.busca.toLowerCase())) return false;
    if (filtros.precoMin !== undefined && veiculo.preco < filtros.precoMin) return false;
    if (filtros.precoMax !== undefined && veiculo.preco > filtros.precoMax) return false;
    return true;
  });

  if (filtros.ordem) {
    const campo = filtros.ordem;
    const fator = filtros.direcao === 'desc' ? -1 : 1;

    resultado.sort((a, b) => {
      if (a[campo] < b[campo]) return -1 * fator;
      if (a[campo] > b[campo]) return 1 * fator;
      return 0;
    });
  }

  const inicio = (filtros.pagina - 1) * filtros.limite;

  return {
    dados: resultado.slice(inicio, inicio + filtros.limite),
    total: resultado.length,
    pagina: filtros.pagina,
    limite: filtros.limite,
  };
}