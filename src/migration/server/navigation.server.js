export class SourceRedirect extends Error { constructor(to){ super('Navigation'); this.to=to; } }
export function redirect(to){ throw new SourceRedirect(to); }
export function notFound(){ throw new SourceRedirect('/dashboard?m='+encodeURIComponent(JSON.stringify({tipo:'erro',msg:'Registro não encontrado.'}))); }
export function isRedirectError(e){ return e instanceof SourceRedirect; }
export function revalidatePath(){}
