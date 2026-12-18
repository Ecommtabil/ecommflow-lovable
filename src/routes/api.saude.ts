import { createFileRoute } from '@tanstack/react-router';
export const Route=createFileRoute('/api/saude')({server:{handlers:{GET:async({request})=>{const {health}=await import('@/migration/server/jobs.server');return health();}}}});
