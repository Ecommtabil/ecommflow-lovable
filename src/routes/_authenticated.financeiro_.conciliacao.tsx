import { createFileRoute } from '@tanstack/react-router';
import { MigratedPage,pageOptions,PageError,PageNotFound } from '@/migration/page';
export const Route=createFileRoute("/_authenticated/financeiro_/conciliacao")({
 validateSearch:(search:Record<string,unknown>):Record<string,string>=>Object.fromEntries(Object.entries(search).filter(([,v])=>typeof v==='string').map(([k,v])=>[k,String(v)])),
 loaderDeps:({search})=>({search}),
 loader:({context,params,deps})=>context.queryClient.ensureQueryData(pageOptions("/financeiro/conciliacao",deps.search)),
 head:()=>({meta:[{title:"EcommFlow \u00b7 Financeiro \u00b7 conciliacao"},{name:'description',content:"Financeiro \u00b7 conciliacao \u2014 Gest\u00e3o de tarefas e rotinas do seu escrit\u00f3rio."},{property:'og:title',content:"EcommFlow \u00b7 Financeiro \u00b7 conciliacao"},{property:'og:description',content:"Financeiro \u00b7 conciliacao \u2014 Gest\u00e3o de tarefas e rotinas do seu escrit\u00f3rio."},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component:Page,errorComponent:PageError,notFoundComponent:PageNotFound,
});
function Page(){const params=Route.useParams();const search=Route.useSearch();return <MigratedPage path={"/financeiro/conciliacao"} search={search}/>;}
