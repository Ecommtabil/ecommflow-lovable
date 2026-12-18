import { encodeArguments } from './arguments';
import { supabase } from '@/integrations/supabase/client';
// Components call this installed useServerFn wrapper, not an unwrapped RPC reference.
let executor;let beforeSignOut;let navigate;
export function installActionExecutor(fn,clear,nav){executor=fn;beforeSignOut=clear;navigate=nav;}
export async function callAction(name,args){
 if(name==='auth.sair'){await beforeSignOut?.();await supabase.auth.signOut();navigate?.('/login');return;}
 if(!executor)throw new Error('Aguarde a página carregar.');
 const response=await executor({data:{name,args:await encodeArguments(args)}});
 if(response.redirect){await navigate?.(response.redirect);return;}
 return response.result;
}
