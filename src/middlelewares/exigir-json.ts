import { NextFunction, Request, Response } from 'express';
import { ErroHttp } from '../erros/erro-http.js';
import { StatusHttp } from '../tipos.js';

export function exigirJson(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  // Só faz sentido em requisições com corpo
  if (!req.is('application/json')) {
    throw new ErroHttp(
      StatusHttp.TipoNaoSuportado,
      'Content-Type deve ser application/json'
    );
  }
  next();
}