import { AsyncLocalStorage } from 'node:async_hooks';
import { supabaseAdmin } from '@/integrations/supabase/client.server';
export const requestContext = new AsyncLocalStorage();
export function literal(v){
 if(v == null)return 'NULL';
 if(typeof v==='boolean')return v?'TRUE':'FALSE';
 if(typeof v==='number'){if(!Number.isFinite(v))throw new Error('Número inválido');return String(v)}
 if(v instanceof Date)v=v.toISOString();
 if(typeof v==='object')v=JSON.stringify(v);
 return "E'"+String(v).replaceAll('\\','\\\\').replaceAll("'","''")+"'";
}
export function bind(sql,params=[]){return sql.replace(/\$(\d+)/g,(_,i)=>literal(params[Number(i)-1]));}
async function batch(statements,ctx,dry_run=false){
 const {data,error}=await supabaseAdmin.rpc('ef_sql',{statements,operador:ctx?.id??null,escritorio:ctx?.esc??null,dry_run});
 if(error)throw Object.assign(new Error(error.message),{code:error.code});
 return data;
}
export async function q(sql,params=[]){
 const ctx=requestContext.getStore();if(!ctx)throw new Error('Acesso não autorizado');
 return (await batch([bind(sql,params)],ctx))[0].rows;
}
export async function q1(sql,params=[]){return (await q(sql,params))[0]}
const serialTables=new Set(['escritorios','operadores','departamentos','grupos','clientes','rotinas','rotina_etapas','tarefas','tarefa_etapas','historico_tarefas','boletos','conciliacao_boletos','sn_calculos']);
/** Stable IDs are reserved outside the write. Each prefix runs in a rolled-back subtransaction; only the final complete batch commits. */
export async function tx(ctx,fn){
 const current=requestContext.getStore();if(!current||ctx?.id!==current.id||ctx?.esc!==current.esc)throw new Error('Acesso não autorizado');
 const statements=[];
 const c={query:async(sql,params=[])=>{
  let st=bind(sql,params);
  const next=st.match(/^\s*SELECT nextval\('([a-z_]+)'\) AS id\s*$/i);
  if(next){const result=(await batch([st],ctx))[0];st=`SELECT ${result.rows[0].id} AS id`;}
  const insert=st.match(/^\s*INSERT INTO (\w+)\s*\(([^)]+)\)\s*VALUES\s*\(/i);
  if(insert&&serialTables.has(insert[1])&&!insert[2].split(',').map(x=>x.trim()).includes('id')){
   const table=insert[1]==='operadores'?'operador_profiles':insert[1];
   const id=(await batch([`SELECT nextval('${table}_id_seq') AS id`],ctx))[0].rows[0].id;
   st=st.replace(insert[0],`INSERT INTO ${insert[1]} (id,${insert[2]}) VALUES (${id},`);
  }
  statements.push(st);
  const result=await batch(statements,ctx,true);
  return result[result.length-1];
 }};
 const result=await fn(c);
 if(statements.length)await batch(statements,ctx,false);
 return result;
}
export function msgErro(e){if(e?.code==='P0001')return e.message;if(e?.code==='23505')return 'Registro duplicado (já existe um cadastro com esses dados).';if(e?.code==='23503')return 'Registro vinculado a outro cadastro.';console.error(e);return 'Não foi possível concluir a operação.'}
