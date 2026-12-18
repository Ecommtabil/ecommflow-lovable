import { Link } from '@tanstack/react-router';
import { downloadPrivate } from './downloads';
import { sourcePaths } from './paths';
export default function SourceLink({href,children,...props}){
 if(href?.startsWith('/api/clientes/'))return <button type="button" {...props} onClick={()=>downloadPrivate(href).catch(e=>window.alert(e.message))}>{children}</button>;
 if(!href?.startsWith('/'))return <a href={href} {...props}>{children}</a>;
 const [base,hash]=href.split('#');const [path,qs]=base.split('?');const search=Object.fromEntries(new URLSearchParams(qs));
 const target=sourcePaths.map(p=>({p,m:path.match(new RegExp('^'+p.replace('$id','([^/]+)')+'$'))})).find(x=>x.m);
 return <Link to={target?.p??path} params={target?.m[1]?{id:target.m[1]}:{}} search={search} hash={hash??""} {...props}>{children}</Link>;
}
SourceLink.island='SourceLink';
