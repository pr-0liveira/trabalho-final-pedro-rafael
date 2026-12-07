import { VeiculoNovo, VeiculoParcial, CampoOrdenacao } from '../src/tipos.js';
// Converte o texto do parâmetro em um id válido (inteiro positivo)
export function lerId(texto: string): number | undefined {
    const id = Number(texto);
    return Number.isInteger(id) && id > 0 ? id : undefined;
}
// Aceita qualquer subconjunto dos campos, desde que com o tipo certo
export function ehVeiculoParcial(valor: unknown): valor is VeiculoParcial {
    if (typeof valor !== 'object' || valor === null) {
        return false;
    }
    const candidato = valor as Record<string, unknown>;
    return (
        (candidato.nome === undefined || typeof candidato.nome === 'string') &&
        (candidato.preco === undefined || typeof candidato.preco === 'number') &&
        (candidato.estoque === undefined || typeof candidato.estoque === 'number')
    );
}
export function ehVeiculoNovo(valor: unknown): valor is VeiculoNovo {
    if (typeof valor !== 'object' || valor === null) {
        return false;
    }
    const candidato = valor as Record<string, unknown>;
    return (
        typeof candidato.nome === 'string' &&
        typeof candidato.preco === 'number'
);
}
// Aceita apenas texto simples e não vazio
export function lerTexto(valor: unknown): string | undefined {
    return typeof valor === 'string' && valor.trim() !== ''
        ? valor.trim()
        : undefined;
}

// undefined se ausente; NaN se presente, mas não numérico
export function lerNumero(valor: unknown): number | undefined {
    const texto = lerTexto(valor);
    return texto === undefined ? undefined : Number(texto);
}

// Valor padrão se ausente; undefined se não for inteiro positivo
export function lerInteiro(valor: unknown, padrao: number): number | undefined {
    const texto = lerTexto(valor);
    return texto === undefined ? padrao : lerId(texto);
}

// Campos permitidos para ordenação
const CAMPOS_ORDENACAO: string[] = [
    'id',
    'modelo',
    'ano',
    'quilometragem',
    'marca',
    'vendido',
    'preco'
];

export function ehCampoOrdenacao(valor: string): valor is CampoOrdenacao {
    return CAMPOS_ORDENACAO.includes(valor);
}