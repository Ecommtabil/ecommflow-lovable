import { describe,it,expect } from 'vitest';
import { aliquotaEfetiva,faixaDe,dadosVazios,rbt12,absMes,extrapolar,tabelaVigente } from '@/migration/shared/simples/motor';
import { TABELA_2025 } from '@/migration/shared/simples/tabela2025';
import { decodeArguments } from '@/migration/arguments';
describe('Preserved Simples Nacional rules',()=>{
 it('keeps source bracket boundaries inclusive',()=>{expect(faixaDe(180000)).toBe(1);expect(faixaDe(180001)).toBe(2);expect(faixaDe(4800000)).toBe(6);expect(faixaDe(4800001)).toBe(7)});
 it('keeps effective rate and deduction calculation',()=>{const faixa=TABELA_2025['I'][1];expect(aliquotaEfetiva(300000,faixa)).toBeCloseTo(0.0532,8)});
 it('uses a manual RBT12 override rather than calculated history',()=>{const d=dadosVazios(2025);d.rbt12Manual[0]=123456;expect(rbt12(d,absMes(2025,0))).toEqual({valor:123456,origem:'manual'})});
 it('annualizes the first active month by twelve',()=>{const d=dadosVazios(2025);d.inicioAtividade=true;d.mesInicio='2025-01';d.receitas['I'][0]={integral:10000};expect(rbt12(d,absMes(2025,0))).toEqual({valor:120000,origem:'primeiro-mes'})});
 it('keeps the source monthly projection formula',()=>{expect(extrapolar(1000,10,absMes(2025,0))).toBe(3100)});
 it('uses the latest existing table version not later than the selected year',()=>{const changed=structuredClone(TABELA_2025);changed['I'][0]!.aliquota=5;expect(tabelaVigente({'2025':TABELA_2025,'2026':changed},2027,TABELA_2025)).toBe(changed)});
});
describe('Migration file transport',()=>{
 it('reconstructs form fields and duplicate checkbox values',()=>{const [fd]=decodeArguments([{$form:true,entries:[['ok','1'],['ok','2'],['name','CLIENT']]}]);expect(fd.getAll('ok')).toEqual(['1','2']);expect(fd.get('name')).toBe('CLIENT')});
 it('reconstructs original file names and bytes',async()=>{const [fd]=decodeArguments([{$form:true,entries:[['file',{$file:true,name:'sample.xlsx',type:'application/octet-stream',bytes:[65,66]}]]}]);const file=fd.get('file');expect(file.name).toBe('sample.xlsx');const bytes=await new Promise<ArrayBuffer>((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result as ArrayBuffer);reader.onerror=()=>reject(reader.error);reader.readAsArrayBuffer(file)});expect(Array.from(new Uint8Array(bytes))).toEqual([65,66])});
});
