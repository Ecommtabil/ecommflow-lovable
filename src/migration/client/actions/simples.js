import { callAction } from '@/migration/action-client';
export const criarCalculo=(...args)=>callAction('simples.criarCalculo',args);
export const salvarDadosCalculo=(...args)=>callAction('simples.salvarDadosCalculo',args);
export const excluirCalculo=(...args)=>callAction('simples.excluirCalculo',args);
export const salvarTabelaSimples=(...args)=>callAction('simples.salvarTabelaSimples',args);
export const novaVersaoTabela=(...args)=>callAction('simples.novaVersaoTabela',args);
export const restaurarTabelaPadrao=(...args)=>callAction('simples.restaurarTabelaPadrao',args);
export const excluirVersaoTabela=(...args)=>callAction('simples.excluirVersaoTabela',args);