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
Object.defineProperty(exports, "__esModule", { value: true });
exports.listar = listar;
exports.buscar = buscar;
exports.criar = criar;
exports.atualizar = atualizar;
exports.remover = remover;
var veiculos = [
    { id: 1, modelo: 'civic', ano: 2007, quilometragem: 16000, marca: 'honda', vendido: false },
    { id: 2, modelo: 'golf', ano: 2016, quilometragem: 45500, marca: 'wolks', vendido: false, preco: 65000 }
];
var proximoId = 3;
function listar() {
    return veiculos;
}
function buscar(id) {
    return veiculos.find(function (item) { return item.id === id; });
}
function criar(dados) {
    var novo = __assign({ id: proximoId++ }, dados);
    veiculos.push(novo);
    return novo;
}
function atualizar(id, dados) {
    var existente = buscar(id);
    if (!existente) {
        return undefined;
    }
    var atualizado = __assign(__assign(__assign({}, existente), dados), { id: id });
    var indice = veiculos.indexOf(existente);
    veiculos[indice] = atualizado;
    return atualizado;
}
function remover(id) {
    var indice = veiculos.findIndex(function (item) { return item.id === id; });
    if (indice === -1) {
        return false;
    }
    veiculos.splice(indice, 1);
    return true;
}
// readonly id: number;
// modelo: string;
// ano: number;
// quilometragem: number;
// marca: string;
// vendido:boolean;
// preco?: number
