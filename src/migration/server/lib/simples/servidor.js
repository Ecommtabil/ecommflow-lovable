import { q, q1 } from '@/migration/server/db.server';
import { normalizar } from '@/migration/shared/simples/motor';
export async function tabelasDoEscritorio(esc) {
    const R = await q('SELECT ano, tabela FROM sn_tabelas WHERE escritorio_id = $1 ORDER BY ano', [esc]);
    return Object.fromEntries(R.map((r) => [String(r.ano), r.tabela]));
}
export async function carregarCalculo(esc, id) {
    const r = await q1(`SELECT s.id, s.cliente_id, c.razao_social, c.cnpj, c.regime, s.ano, s.dados, s.atualizado_em, o.nome AS atualizado_por
       FROM sn_calculos s JOIN clientes c ON c.id = s.cliente_id LEFT JOIN operadores o ON o.id = s.atualizado_por
      WHERE s.id = $1 AND s.escritorio_id = $2`, [id, esc]);
    if (!r)
        return undefined;
    return { ...r, dados: normalizar({ ...r.dados, ano: r.ano }) };
}
