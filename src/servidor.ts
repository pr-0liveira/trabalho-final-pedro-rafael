
import express, { Request, Response } from 'express';
import * as repositorio from './veiculos';
import { StatusHttp, VeiculoNovo } from './tipos';
import {
    ehCampoOrdenacao,
    ehVeiculoNovo,
    ehVeiculoParcial,
    lerId,
    lerInteiro,
    lerNumero,
    lerTexto,
} from './validacao';
const app = express();
const PORTA = 3000;

app.disable('x-powered-by');
app.get('/eco', (req, res) => {
    res.json({ caminho: req.path, query: req.query });
});

app.use(express.json());

function responderErro(res: Response, status: StatusHttp, mensagem: string): void {
    res.status(status).json({ erro: mensagem });
}

// LISTAR VEÍCULOS
function listarVeiculos(req: Request, res: Response): void {
    const pagina = lerInteiro(req.query.pagina, 1);
    const limite = lerInteiro(req.query.limite, 10);
    const precoMin = lerNumero(req.query.precoMin);
    const precoMax = lerNumero(req.query.precoMax);
    const ordem = lerTexto(req.query.ordem);
    const direcao = lerTexto(req.query.direcao) ?? 'asc';
    
}

// CRIAR VEÍCULO
function criarVeiculo(req: Request, res: Response): void {
    const corpo: unknown = req.body;

    if (!ehVeiculoNovo(corpo)) {
        return responderErro(res, StatusHttp.EntidadeInvalida, 'Campos obrigatórios inválidos');
    }

    const novo = repositorio.criar({ ...corpo });

    res.status(StatusHttp.Criado)
        .location(`/veiculos/${novo.id}`)
        .json(novo);
}

// BUSCAR VEÍCULO
function buscarVeiculo(req: Request<{ id: string }>, res: Response): void {
    const id = lerId(req.params.id);

    if (id === undefined) {
        return responderErro(res, StatusHttp.RequisicaoInvalida, 'Id inválido');
    }

    const veiculo = repositorio.buscar(id);

    if (!veiculo) {
        return responderErro(res, StatusHttp.NaoEncontrado, 'Veículo não encontrado');
    }

    res.status(StatusHttp.OK).json(veiculo);
}

// SUBSTITUIR VEÍCULO
function substituirVeiculo(req: Request<{ id: string }>, res: Response): void {
    const id = lerId(req.params.id);
    const corpo: unknown = req.body;

    if (id === undefined) {
        return responderErro(res, StatusHttp.RequisicaoInvalida, 'Id inválido');
    }

    if (!ehVeiculoNovo(corpo)) {
        return responderErro(res, StatusHttp.EntidadeInvalida, 'Campos obrigatórios inválidos');
    }

    const veiculo = repositorio.substituir(id, { ...corpo });

    if (!veiculo) {
        return responderErro(res, StatusHttp.NaoEncontrado, 'Veículo não encontrado');
    }

    res.status(StatusHttp.OK).json(veiculo);
}

// ATUALIZAR VEÍCULO
function atualizarVeiculo(req: Request<{ id: string }>, res: Response): void {
    const id = lerId(req.params.id);
    const corpo: unknown = req.body;

    if (id === undefined) {
        return responderErro(res, StatusHttp.RequisicaoInvalida, 'Id inválido');
    }

    if (!ehVeiculoParcial(corpo)) {
        return responderErro(res, StatusHttp.EntidadeInvalida, 'Campos com tipo inválido');
    }

    const veiculo = repositorio.atualizar(id, corpo);

    if (!veiculo) {
        return responderErro(res, StatusHttp.NaoEncontrado, 'Veículo não encontrado');
    }

    res.status(StatusHttp.OK).json(veiculo);
}

// REMOVER VEÍCULO
function removerVeiculo(req: Request<{ id: string }>, res: Response): void {
    const id = lerId(req.params.id);

    if (id === undefined) {
        return responderErro(res, StatusHttp.RequisicaoInvalida, 'Id inválido');
    }

    if (!repositorio.remover(id)) {
        return responderErro(res, StatusHttp.NaoEncontrado, 'Veículo não encontrado');
    }

    res.status(StatusHttp.SemConteudo).end();
}

// REGISTRO DAS ROTAS
app.get('/veiculos', listarVeiculos);
app.post('/veiculos', criarVeiculo);
app.get('/veiculos/:id', buscarVeiculo);
app.put('/veiculos/:id', substituirVeiculo);
app.patch('/veiculos/:id', atualizarVeiculo);
app.delete('/veiculos/:id', removerVeiculo);

// ROTA NÃO ENCONTRADA
app.use((req, res) => {
    responderErro(
        res,
        StatusHttp.NaoEncontrado,
        `Rota ${req.method} ${req.path} não encontrada`
    );
});

// INICIAR SERVIDOR
app.listen(PORTA, () => {
    console.log(`Servidor rodando em http://localhost:${PORTA}`);
});
