import { requestContext } from './db.server';
import { redirect } from './navigation.server';
export async function sessao(){return requestContext.getStore()??null}
export async function exigirUsuario(){const s=await sessao();if(!s)redirect('/login');return s}
export async function exigirGestor(){const s=await exigirUsuario();if(s.perfil!=='gestor')redirect('/dashboard');return s}
export async function exigirFinanceiro(){const s=await exigirUsuario();if(!s.fin)redirect('/dashboard');return s}
export const ehGestor=s=>s.perfil==='gestor';
export async function alterarSenha(fd){const s=await exigirUsuario();const nova=String(fd.get('nova')||'');if(nova!==fd.get('confirma')||nova.length<8)return redirect('/conta?m='+encodeURIComponent(JSON.stringify({tipo:'erro',msg:'Confira a nova senha (mínimo 8 caracteres).'})));const {error}=await s.client.auth.updateUser({password:nova,current_password:String(fd.get('atual')||'')});return redirect('/conta?m='+encodeURIComponent(JSON.stringify({tipo:error?'erro':'ok',msg:error?'Não foi possível alterar a senha. Confira a senha atual.':'Senha alterada.'})));}
