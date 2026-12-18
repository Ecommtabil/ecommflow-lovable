import { createElement, useEffect } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { useMutation } from '@tanstack/react-query';
import { useNavigate, useLocation } from '@tanstack/react-router';
import { runEcommAction } from '@/lib/ecommflow.functions';
import { islands } from './client/islands';
import SourceLink from './link';
import { callAction,installActionExecutor } from './action-client';
function decode(value){
 if(Array.isArray(value))return value.map(decode);
 if(value?.$node)return render(value);
 if(value&&typeof value==='object'){if(value.$action)return (...args)=>callAction(value.$action,args);return Object.fromEntries(Object.entries(value).map(([k,v])=>[k,decode(v)]));}
 return value;
}
function QueryForm({children,...props}){const navigate=useNavigate();const location=useLocation();return <form {...props} onSubmit={e=>{e.preventDefault();const search=Object.fromEntries(new FormData(e.currentTarget));navigate({to:location.pathname,search})}}>{children}</form>}
function render(value){
 if(!value?.$node)return decode(value);
 const props=decode(value.props);const component=value.island?(value.type==='SourceLink'?SourceLink:islands[value.type]):value.type;
 if(!component)throw new Error('Tela interativa não encontrada: '+value.type);
 if(component==='form'&&!props.action)return createElement(QueryForm,{...props,key:value.key});
 return createElement(component,{...props,key:value.key});
}
export function SourceTree({tree}){
 const action=useServerFn(runEcommAction);const mutation=useMutation({mutationFn:action});
 useEffect(()=>{installActionExecutor(input=>mutation.mutateAsync(input));return()=>installActionExecutor(null)},[mutation.mutateAsync]);
 return render(tree);
}
