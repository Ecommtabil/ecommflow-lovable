import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import Link from '@/migration/link';
import { exigirGestor } from '@/migration/server/auth.server';
import { q } from '@/migration/server/db.server';
export const metadata = { title: 'EcommFlow · Equipe' };
export default async function Equipe() {
    const s = await exigirGestor();
    const E = await q(`SELECT o.id, o.nome, o.perfil,
            count(t.id) FILTER (WHERE t.status IN ('pendente','em_andamento','atrasada')) AS aberto,
            count(t.id) FILTER (WHERE t.status IN ('pendente','em_andamento') AND t.prazo = CURRENT_DATE) AS hoje,
            count(t.id) FILTER (WHERE t.status = 'atrasada') AS atr,
            count(t.id) FILTER (WHERE t.status IN ('pendente','em_andamento') AND t.prazo BETWEEN CURRENT_DATE + 1 AND CURRENT_DATE + 3) AS breve,
            count(t.id) FILTER (WHERE t.status = 'concluida' AND t.conferida_por IS NULL) AS aconf,
            count(t.id) FILTER (WHERE date_trunc('month', t.prazo) = date_trunc('month', CURRENT_DATE)) AS mes,
            count(t.id) FILTER (WHERE date_trunc('month', t.prazo) = date_trunc('month', CURRENT_DATE) AND t.status = 'concluida' AND t.concluida_em::date <= t.prazo) AS noprazo
       FROM operadores o
       LEFT JOIN tarefas t ON t.operador_id = o.id AND t.departamento_id IN (SELECT id FROM departamentos WHERE NOT restrito_gestor)
      WHERE o.escritorio_id = $1 AND o.ativo GROUP BY o.id, o.nome, o.perfil ORDER BY o.perfil DESC, o.nome`, [s.esc]);
    return (_jsxs(_Fragment, { children: [_jsx("h2", { style: { margin: '0 0 14px' }, children: "Acompanhamento da equipe" }), _jsx("p", { className: "mut", children: "Clique em uma pessoa para ver e conferir as tarefas dela." }), _jsx("div", { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: 12 }, children: E.map((o) => {
                    const pct = o.mes ? Math.round((100 * o.noprazo) / o.mes) : null;
                    return (_jsxs(Link, { href: `/equipe/${o.id}`, className: "card kpi clk", style: o.hoje || o.atr ? { border: '2px solid var(--bad)' } : undefined, children: [_jsxs("div", { style: { display: 'flex', justifyContent: 'space-between' }, children: [_jsx("b", { style: { fontSize: 16 }, children: o.nome }), _jsx("span", { className: "desc", children: o.perfil })] }), _jsxs("div", { style: { display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, marginTop: 12, textAlign: 'center' }, children: [_jsxs("div", { children: [_jsx("div", { style: { fontSize: 22, fontWeight: 700 }, children: o.aberto }), _jsx("div", { className: "desc", children: "em aberto" })] }), _jsxs("div", { children: [_jsx("div", { style: { fontSize: 22, fontWeight: 700, color: 'var(--bad)' }, children: o.hoje + o.atr }), _jsx("div", { className: "desc", children: "hoje/atrasadas" })] }), _jsxs("div", { children: [_jsx("div", { style: { fontSize: 22, fontWeight: 700, color: 'var(--warn)' }, children: o.breve }), _jsx("div", { className: "desc", children: "at\u00E9 3 dias" })] })] }), _jsx("div", { style: { marginTop: 12, height: 8, background: '#eef2f7', borderRadius: 4 }, children: _jsx("div", { style: { width: `${pct || 0}%`, height: '100%', background: 'var(--ok)', borderRadius: 4 } }) }), _jsxs("div", { className: "desc", style: { marginTop: 4, display: 'flex', justifyContent: 'space-between' }, children: [_jsx("span", { children: pct === null ? 'Sem tarefas no mês' : `${pct}% no prazo (mês)` }), !!o.aconf && _jsxs("span", { style: { color: 'var(--ok)', fontWeight: 600 }, children: ["\uD83D\uDD0E ", o.aconf, " a conferir"] })] })] }, o.id));
                }) })] }));
}
