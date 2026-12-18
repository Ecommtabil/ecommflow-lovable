import { describe,it,expect } from 'vitest';
import { requestContext,bind,tx } from '@/migration/server/db.server';
import { exigirGestor,exigirFinanceiro } from '@/migration/server/auth.server';
describe('Migration access rules',()=>{
 it('rejects an operator on manager-only operations',async()=>{
  await expect(requestContext.run({id:1,esc:1,perfil:'operador',fin:false},()=>exigirGestor())).rejects.toMatchObject({to:'/dashboard'});
 });
 it('rejects finance operations without finance permission',async()=>{
  await expect(requestContext.run({id:1,esc:1,perfil:'gestor',fin:false},()=>exigirFinanceiro())).rejects.toMatchObject({to:'/dashboard'});
 });
 it('requires the transaction identity to match the authenticated office',async()=>{
  await expect(requestContext.run({id:1,esc:1},()=>tx({id:1,esc:2},async()=>null))).rejects.toThrow('Acesso não autorizado');
 });
 it('escapes quoted and backslash-containing values as SQL literals',()=>{
  expect(bind('SELECT $1,$2',["O'Reilly\\data",42])).toBe("SELECT E'O''Reilly\\\\data',42");
 });
});
