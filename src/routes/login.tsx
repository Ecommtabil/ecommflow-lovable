import { createFileRoute } from '@tanstack/react-router';
import { LoginScreen } from '@/migration/auth';
export const Route=createFileRoute('/login')({component:LoginScreen,head:()=>({meta:[{title:"EcommFlow \u00b7 Acesso"},{name:'description',content:'Gestão de tarefas, rotinas e prazos do seu escritório.'},{property:'og:title',content:"EcommFlow \u00b7 Acesso"},{property:'og:description',content:'Rotinas, prazos e conferências em um só fluxo.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]})});
