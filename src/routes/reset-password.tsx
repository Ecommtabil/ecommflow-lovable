import { createFileRoute } from '@tanstack/react-router';
import { ResetPasswordScreen } from '@/migration/auth';
export const Route=createFileRoute('/reset-password')({component:ResetPasswordScreen,head:()=>({meta:[{title:"EcommFlow \u00b7 Nova senha"},{name:'description',content:'Gestão de tarefas, rotinas e prazos do seu escritório.'},{property:'og:title',content:"EcommFlow \u00b7 Nova senha"},{property:'og:description',content:'Rotinas, prazos e conferências em um só fluxo.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]})});
