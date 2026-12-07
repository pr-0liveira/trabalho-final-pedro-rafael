"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StatusHttp = void 0;
var StatusHttp;
(function (StatusHttp) {
    StatusHttp[StatusHttp["OK"] = 200] = "OK";
    StatusHttp[StatusHttp["Criado"] = 201] = "Criado";
    StatusHttp[StatusHttp["SemConteudo"] = 204] = "SemConteudo";
    StatusHttp[StatusHttp["NaoEncontrado"] = 404] = "NaoEncontrado";
    StatusHttp[StatusHttp["MetodoNaoPermitido"] = 405] = "MetodoNaoPermitido";
    StatusHttp[StatusHttp["EntidadeInvalida"] = 422] = "EntidadeInvalida";
})(StatusHttp || (exports.StatusHttp = StatusHttp = {}));
