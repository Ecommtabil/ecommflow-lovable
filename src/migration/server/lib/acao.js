import { redirect } from '@/migration/server/navigation.server';
import { revalidatePath } from '@/migration/server/navigation.server';
import { isRedirectError } from '@/migration/server/navigation.server';
import { msgErro } from '@/migration/server/db.server';
export class ErroNegocio extends Error {
}
export function voltar(fd, padrao = '/dashboard') {
    const b = String(fd.get('back') || '');
    return b.startsWith('/') && !b.startsWith('//') ? b : padrao;
}
/** Executa uma ação de formulário: trata erros, mostra aviso e volta para a tela de origem. */
export async function executar(fd, fn, okMsg, padrao = '/dashboard') {
    let msg = okMsg;
    let tipo = 'ok';
    let destino = voltar(fd, padrao);
    try {
        const r = await fn();
        if (typeof r === 'string' && r.startsWith('/'))
            destino = r;
    }
    catch (e) {
        if (isRedirectError(e))
            throw e;
        tipo = 'erro';
        msg = e instanceof ErroNegocio ? e.message : msgErro(e);
    }
    revalidatePath('/', 'layout');
    // A mensagem de retorno vai na URL (lida e removida pelo componente <Flash/>)
    const m = encodeURIComponent(JSON.stringify({ tipo, msg }));
    redirect(`${destino}${destino.includes('?') ? '&' : '?'}m=${m}`);
}
export const txt = (fd, k) => String(fd.get(k) ?? '').trim();
export const num = (fd, k) => {
    const v = parseInt(txt(fd, k), 10);
    return Number.isFinite(v) ? v : null;
};
export const bool = (fd, k) => fd.get(k) === 'on' || fd.get(k) === 'true';
