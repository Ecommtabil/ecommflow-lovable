import { bearerContext } from './application.server';
import { requestContext,q } from './db.server';
import { planilhaClientes,respostaXlsx } from './lib/planilha';
import { filtroClientesSql } from '../shared/filtroClientes';
export async function exportClients(request,model){
 try{const s=await bearerContext(request);if(s.perfil!=='gestor')return Response.json({erro:'não autorizado'},{status:403});return requestContext.run(s,async()=>{
  const ops=await q('SELECT nome FROM operadores WHERE escritorio_id = $1 AND ativo ORDER BY nome',[s.esc]);
  let rows=[];
  if(!model){const sp=Object.fromEntries(new URL(request.url).searchParams);const {where,params}=filtroClientesSql(s.esc,sp);
   const clients=await q(`SELECT c.cnpj,c.razao_social,c.cod_alter,g.nome AS grupo,c.ramo,c.regime,c.entrada_escritorio,o.nome AS responsavel,c.meio_envio,c.contato,c.contato_documentos,c.ativo FROM clientes c LEFT JOIN grupos g ON g.id=c.grupo_id LEFT JOIN operadores o ON o.id=c.operador_padrao WHERE ${where} ORDER BY c.razao_social,c.id`,params);
   rows=clients.map(c=>[c.cnpj,c.razao_social,c.cod_alter,c.grupo,c.ramo,c.regime,c.entrada_escritorio?c.entrada_escritorio.slice(5,7)+'/'+c.entrada_escritorio.slice(0,4):null,c.responsavel,c.meio_envio,c.contato,c.contato_documentos,c.ativo?'SIM':'NÃO']);}
  return respostaXlsx(await planilhaClientes(rows,ops.map(o=>o.nome),model),model?'modelo_empresas_ecommflow.xlsx':'empresas_'+new Date().toISOString().slice(0,10)+'.xlsx');
 });}catch(e){console.error(e);return Response.json({erro:'não autorizado'},{status:401});}
}
