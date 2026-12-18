import { callAction } from '@/migration/action-client';
export const mudarStatus=(...args)=>callAction('tarefas.mudarStatus',args);
export const marcarEtapa=(...args)=>callAction('tarefas.marcarEtapa',args);
export const conferir=(...args)=>callAction('tarefas.conferir',args);
export const transferir=(...args)=>callAction('tarefas.transferir',args);
export const criarTarefa=(...args)=>callAction('tarefas.criarTarefa',args);
export const salvarRotina=(...args)=>callAction('tarefas.salvarRotina',args);
export const alternarRotina=(...args)=>callAction('tarefas.alternarRotina',args);
export const excluirRotina=(...args)=>callAction('tarefas.excluirRotina',args);