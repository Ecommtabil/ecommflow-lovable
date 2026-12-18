import { jsx as _jsx } from "react/jsx-runtime";
import { exigirFinanceiro } from '@/migration/server/auth.server';
import { q } from '@/migration/server/db.server';
import { CobrancaPdf } from '@/migration/server/islands/app_(app)_financeiro_cobrancas_pdf_CobrancaPdf';
export const metadata = { title: 'EcommFlow · Cobrança a partir de PDF' };
export default async function NovaCobrancaPdf() {
    const s = await exigirFinanceiro();
    const resp = await q('SELECT id, nome FROM operadores WHERE escritorio_id = $1 AND ativo AND acesso_financeiro ORDER BY nome', [s.esc]);
    return _jsx(CobrancaPdf, { responsaveis: resp, eu: s.id });
}
