"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var http = require("http");
var tipos_1 = require("./tipos");
var repositorio = require("./veiculos");
var porta = 3000;
function lerCorpo(requisicao) {
    return new Promise(function (resolver) {
        var dados = '';
        requisicao.on('data', function (pedaco) { return (dados += pedaco); });
        requisicao.on('end', function () {
            resolver(dados ? JSON.parse(dados) : {});
        });
    });
}
function responder(resposta, status, corpo) {
    resposta.writeHead(status, {
        'Content-Type': 'application/json'
    });
    resposta.end(corpo === undefined ? '' : JSON.stringify(corpo));
}
function ehVeiculoNovo(valor) {
    if (typeof valor !== 'object' || valor === null) {
        return false;
    }
    var candidato = valor;
    return (typeof candidato.nome === 'string' &&
        typeof candidato.preco === 'number');
}
var servidor = http.createServer(function (requisicao, resposta) { return __awaiter(void 0, void 0, void 0, function () {
    var url, _a, recurso, idTexto, metodo, id, veiculo, corpo, novo, corpo, atualizado;
    var _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                url = new URL((_b = requisicao.url) !== null && _b !== void 0 ? _b : '/', 'http://localhost');
                _a = url.pathname.split('/').filter(Boolean), recurso = _a[0], idTexto = _a[1];
                metodo = requisicao.method;
                if (recurso !== 'veiculos') {
                    return [2 /*return*/, responder(resposta, tipos_1.StatusHttp.NaoEncontrado, {
                            erro: 'Recurso não encontrado',
                        })];
                }
                id = Number(idTexto);
                // LISTAR VEÍCULOS
                if (metodo === 'GET' && !idTexto) {
                    return [2 /*return*/, responder(resposta, tipos_1.StatusHttp.OK, repositorio.listar())];
                }
                // BUSCAR VEÍCULO POR ID
                if (metodo === 'GET' && idTexto) {
                    veiculo = repositorio.buscar(id);
                    return [2 /*return*/, veiculo
                            ? responder(resposta, tipos_1.StatusHttp.OK, veiculo)
                            : responder(resposta, tipos_1.StatusHttp.NaoEncontrado, {
                                erro: 'Veículo não encontrado',
                            })];
                }
                if (!(metodo === 'POST' && !idTexto)) return [3 /*break*/, 2];
                return [4 /*yield*/, lerCorpo(requisicao)];
            case 1:
                corpo = _c.sent();
                if (!ehVeiculoNovo(corpo)) {
                    return [2 /*return*/, responder(resposta, tipos_1.StatusHttp.EntidadeInvalida, {
                            erro: 'Campos obrigatórios: nome (string) e preco (number)',
                        })];
                }
                novo = repositorio.criar(__assign({}, corpo));
                return [2 /*return*/, responder(resposta, tipos_1.StatusHttp.Criado, novo)];
            case 2:
                if (!(metodo === 'PATCH' && idTexto)) return [3 /*break*/, 4];
                return [4 /*yield*/, lerCorpo(requisicao)];
            case 3:
                corpo = _c.sent();
                atualizado = repositorio.atualizar(id, corpo);
                return [2 /*return*/, atualizado
                        ? responder(resposta, tipos_1.StatusHttp.OK, atualizado)
                        : responder(resposta, tipos_1.StatusHttp.NaoEncontrado, {
                            erro: 'Veículo não encontrado',
                        })];
            case 4:
                // REMOVER VEÍCULO
                if (metodo === 'DELETE' && idTexto) {
                    return [2 /*return*/, repositorio.remover(id)
                            ? responder(resposta, tipos_1.StatusHttp.SemConteudo)
                            : responder(resposta, tipos_1.StatusHttp.NaoEncontrado, {
                                erro: 'Veículo não encontrado',
                            })];
                }
                return [2 /*return*/, responder(resposta, tipos_1.StatusHttp.MetodoNaoPermitido, {
                        erro: 'Método não permitido nesta URI',
                    })];
        }
    });
}); });
servidor.listen(porta, function () {
    console.log("Servidor rodando em http://localhost:".concat(porta));
});
