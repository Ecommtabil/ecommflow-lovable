import { createFileRoute } from '@tanstack/react-router';
export const Route=createFileRoute('/api/cron/diario')({server:{handlers:{GET:async({request})=>{const {daily}=await import('@/migration/server/jobs.server');return daily(request,true);},POST:async({request})=>{const {daily}=await import('@/migration/server/jobs.server');return daily(request,true);}}}});
