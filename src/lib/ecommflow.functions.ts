import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { getRequest, setResponseHeader } from '@tanstack/react-start/server';
const pageInput = z.object({path:z.string(),search:z.record(z.string(),z.string()).default({})});
export const loadEcommPage = createServerFn({method:'GET'}).middleware([requireSupabaseAuth]).inputValidator(pageInput).handler(async({data,context})=>{
 setResponseHeader('Cache-Control','private, no-store');
 const { officeContext,renderPage }=await import('@/migration/server/application.server');
 return renderPage(data.path,data.search,await officeContext(context.supabase,context.userId));
});
export const getEcommSession = createServerFn({method:'GET'}).handler(async()=>{
 setResponseHeader('Cache-Control','private, no-store');
 if(!getRequest().headers.get('authorization'))return null;
 const { bearerContext,publicSession }=await import('@/migration/server/application.server');
 return publicSession(await bearerContext(getRequest()));
});
const actionInput=z.object({name:z.string(),args:z.array(z.unknown())});
export const runEcommAction=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(actionInput).handler(async({data,context})=>{
 const {officeContext,dispatchAction}=await import('@/migration/server/application.server');
 const {decodeArguments}=await import('@/migration/arguments');
 return dispatchAction(data.name,decodeArguments(data.args),await officeContext(context.supabase,context.userId));
});
