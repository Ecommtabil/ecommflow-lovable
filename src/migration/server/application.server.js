import { createClient } from '@supabase/supabase-js';
import { supabaseAdmin } from '@/integrations/supabase/client.server';
import { requestContext } from './db.server';
import { pages } from './pages.server';
import { actions } from './actions.server';
import AppLayout from './screens/layout';
import FinLayout from './screens/financeiro/layout';
import { SourceRedirect } from './navigation.server';
import { isValidElement, Fragment, Suspense } from 'react';
export async function officeContext(client,userId){
 const {data:{user},error}=await client.auth.getUser();
 if(error||!user||user.id!==userId)throw new Error('Entre novamente para continuar.');
 if(!user.email_confirmed_at)throw new Error('Verifique seu e-mail antes de continuar.');
 let {data:profile,error:pe}=await client.from('operador_profiles').select('id,escritorio_id,nome,ativo,acesso_financeiro').eq('auth_id',userId).maybeSingle();
 if(pe)throw pe;
 if(!profile){const {error:joinError}=await client.rpc('ef_join_office');if(joinError)throw joinError;const res=await client.from('operador_profiles').select('id,escritorio_id,nome,ativo,acesso_financeiro').eq('auth_id',userId).single();profile=res.data;}
 if(!profile?.ativo)throw new Error('Seu acesso está desativado.');
 const [{data:role},{data:office}]=await Promise.all([client.from('user_roles').select('perfil').eq('operador_id',profile.id).single(),client.from('escritorios').select('nome,ativo').eq('id',profile.escritorio_id).single()]);
 if(!role||!office?.ativo)throw new Error('Seu acesso está desativado.');
 return {id:profile.id,esc:profile.escritorio_id,nome:profile.nome,perfil:role.perfil,fin:profile.acesso_financeiro,escNome:office.nome,client};
}
export function publicSession(s){return {id:s.id,esc:s.esc,nome:s.nome,perfil:s.perfil,fin:s.fin,escNome:s.escNome};}
function actionName(fn){for(const [group,list]of Object.entries(actions))for(const [name,handler]of Object.entries(list))if(handler===fn)return group+'.'+name;throw new Error('Ação não registrada');}
async function encode(value){
 if(value===undefined||value===null||typeof value==='boolean')return null;
 if(typeof value==='string'||typeof value==='number')return value;
 if(Array.isArray(value))return Promise.all(value.map(encode));
 if(isValidElement(value)){
  const {type,props,key}=value;
  if(type===Fragment||type===Suspense)return encode(props.children);
  if(typeof type==='function'&&!type.island)return encode(await type(props));
  if(typeof type==='object'&&type?._payload)throw new Error('Unsupported lazy screen');
  const out={};for(const [k,v]of Object.entries(props)){if(k==='action'&&typeof v==='function')out[k]={$action:actionName(v)};else if(typeof v==='function')continue;else if(v!==undefined)out[k]=await encodeProp(v);}
  const internalAnchor=type==='a'&&props.href?.startsWith('/');return {$node:true,type:internalAnchor?'SourceLink':typeof type==='string'?type:type.island,props:out,key:key??null,island:internalAnchor||typeof type!=='string'};
 }
 return encodeProp(value);
}
async function encodeProp(v){if(isValidElement(v))return encode(v);if(Array.isArray(v))return Promise.all(v.map(encodeProp));if(v instanceof Date)return v.toISOString();if(v&&typeof v==='object'){const out={};for(const [k,x]of Object.entries(v))if(x!==undefined&&typeof x!=='function')out[k]=await encodeProp(x);return out;}return v??null;}
export async function renderPage(path,search,s){
 const match=pages.map(p=>({p,m:path.match(new RegExp('^'+p.pattern.replace(':id','([^/]+)')+'/?$'))})).find(x=>x.m);
 if(!match)throw new Error('Página não encontrada.');
 return requestContext.run(s,async()=>{try{
  let tree=await match.p.page({params:{id:match.m[1]},searchParams:search});
  if(path.startsWith('/financeiro'))tree=await FinLayout({children:tree});
  const layout=await AppLayout({children:tree});return {tree:await encode(layout),session:publicSession(s)};
 }catch(e){if(e instanceof SourceRedirect)return {redirect:e.to};throw e;}});
}
export async function dispatchAction(name,args,s){
 const [group,key]=name.split('.');const handler=actions[group]?.[key];
 if(typeof handler!=='function')throw new Error('Ação inválida.');
 return requestContext.run(s,async()=>{try{return {result:await handler(...args)}}catch(e){if(e instanceof SourceRedirect)return {redirect:e.to};throw e;}});
}
export async function bearerContext(request){
 const header=request.headers.get('authorization')??'';if(!header.startsWith('Bearer '))throw new Error('Entre para continuar.');
 const client=createClient(process.env['SUPABASE_URL'],process.env['SUPABASE_PUBLISHABLE_KEY'],{global:{headers:{Authorization:header}},auth:{persistSession:false,autoRefreshToken:false}});
 const {data:{user},error}=await client.auth.getUser();if(error||!user)throw new Error('Entre para continuar.');return officeContext(client,user.id);
}
export { supabaseAdmin };
