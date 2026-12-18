import { createFileRoute,Outlet,redirect } from '@tanstack/react-router';
import { sessionOptions,PageError,PageNotFound } from '@/migration/page';
export const Route=createFileRoute('/_authenticated')({ssr:false,beforeLoad:async({context})=>{const session=await context.queryClient.fetchQuery(sessionOptions());if(!session)throw redirect({to:'/login'});},component:()=> <Outlet/>,errorComponent:PageError,notFoundComponent:PageNotFound});
