import { callAction } from '@/migration/action-client';
export const salvarCliente=(...args)=>callAction('cadastros.salvarCliente',args);
export const excluirCliente=(...args)=>callAction('cadastros.excluirCliente',args);
export const importarClientes=(...args)=>callAction('cadastros.importarClientes',args);
export const salvarUsuario=(...args)=>callAction('cadastros.salvarUsuario',args);
export const alterarMinhaSenha=(...args)=>callAction('cadastros.alterarMinhaSenha',args);