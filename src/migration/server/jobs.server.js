import { authenticateCronRequest } from '@/integrations/supabase/cron-auth';
import { supabaseAdmin } from '@/integrations/supabase/client.server';
export async function health(){const {error}=await supabaseAdmin.from('escritorios').select('id',{head:true,count:'exact'});return Response.json({ok:!error,app:'EcommFlow'},{status:error?503:200});}
export async function daily(request,legacy=false){
 let accepted=false;
 if(legacy){const secret=process.env['CRON_SECRET'];accepted=!!secret&&request.headers.get('authorization')==='Bearer '+secret;}
 if(!accepted){const failure=await authenticateCronRequest(request);if(failure)return failure;}
 const {error}=await supabaseAdmin.rpc('ef_sql',{statements:["SELECT gerar_tarefas((now() AT TIME ZONE 'America/Sao_Paulo')::date), marcar_atrasadas((now() AT TIME ZONE 'America/Sao_Paulo')::date)"],operador:null,escritorio:null,dry_run:false});
 if(error){console.error(error);return Response.json({ok:false},{status:500});}
 return Response.json({ok:true});
}
