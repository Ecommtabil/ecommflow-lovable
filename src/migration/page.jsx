import { useSuspenseQuery,queryOptions } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import { useEffect } from 'react';
import { loadEcommPage,getEcommSession } from '@/lib/ecommflow.functions';
import { SourceTree } from './tree';
export const sessionOptions=()=>queryOptions({queryKey:['ecomm-session'],queryFn:()=>getEcommSession(),staleTime:0});
export const pageOptions=(path,search)=>queryOptions({queryKey:['ecomm-page',path,search],queryFn:()=>loadEcommPage({data:{path,search}}),staleTime:0});
export function MigratedPage({path,search}){const {data}=useSuspenseQuery(pageOptions(path,search));const navigate=useNavigate();useEffect(()=>{if(data.redirect)navigate({to:data.redirect})},[data.redirect,navigate]);return data.tree?<SourceTree tree={data.tree}/>:<p style={{padding:24}}>Redirecionando…</p>}
export function PageError({error,reset}){return <div className="card" style={{margin:30}}><h2>Não foi possível abrir esta página</h2><p>{error instanceof Error?error.message:'Tente novamente.'}</p><button className="btn" onClick={()=>{window.location.reload();reset()}}>Tentar novamente</button></div>}
export function PageNotFound(){return <div className="card">Página não encontrada.</div>}
