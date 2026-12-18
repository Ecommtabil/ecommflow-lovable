import { runEcommAction } from '@/lib/ecommflow.functions';
import { encodeArguments } from './arguments';
import { supabase } from '@/integrations/supabase/client';
// Components call this installed useServerFn wrapper, not an unwrapped RPC reference.
let executor;
export function installActionExecutor(fn){executor=fn;}
export async function callAction(name,args){
 if(name==='auth.sair'){await supabase.auth.signOut();window.location.assign('/login');return;}
 if(!executor)throw new Error('Aguarde a página carregar.');
 const response=await executor({data:{name,args:await encodeArguments(args)}});
 if(response.redirect){window.location.assign(response.redirect);return;}
 return response.result;
}
