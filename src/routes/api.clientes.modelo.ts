import { createFileRoute } from '@tanstack/react-router';
export const Route=createFileRoute('/api/clientes/modelo')({server:{handlers:{GET:async({request})=>{const {exportClients}=await import('@/migration/server/exports.server');return exportClients(request,true);}}}});
