import { supabase } from '@/integrations/supabase/client';
export async function downloadPrivate(url){
 const {data:{session}}=await supabase.auth.getSession();if(!session)throw new Error('Entre para baixar a planilha.');
 const response=await fetch(url,{headers:{Authorization:'Bearer '+session.access_token}});if(!response.ok)throw new Error('Não foi possível baixar a planilha.');
 const blob=await response.blob();const object=URL.createObjectURL(blob);const a=document.createElement('a');a.href=object;a.download=response.headers.get('content-disposition')?.match(/filename="?([^";]+)/)?.[1]??'empresas.xlsx';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(object),30000);
}
