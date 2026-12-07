import { NextFunction, Request, Response } from 'express';
import { ErroHttp } from '../erros/erro-http.js';
import { StatusHttp } from '../tipos.js';

export function tratarErros(
  erro: unknown,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  void next; // obrigatório declarar os 4 parâmetros

  if (erro instanceof ErroHttp) {
    res.status(erro.status).json({ erro: erro.message });
    return;
  }

  // Erros que o express.json() gera sozinho (slide 9)
  if (erro instanceof SyntaxError && 'body' in erro) {
    res
      .status(StatusHttp.RequisicaoInvalida)
      .json({ erro: 'JSON malformado no corpo da requisição' });
    return;
  }

  // PayloadTooLargeError (corpo > limit)
  if (
    typeof erro === 'object' &&
    erro !== null &&
    'type' in erro &&
    (erro as { type: string }).type === 'entity.too.large'
  ) {
    res
      .status(StatusHttp.ConteudoMuitoGrande)
      .json({ erro: 'Corpo da requisição excede o limite permitido' });
    return;
  }

  // Erro inesperado (bug) — nunca expor detalhes
  console.error('Erro inesperado:', erro);
  res
    .status(StatusHttp.ErroInterno)
    .json({ erro: 'Erro interno do servidor' });
}