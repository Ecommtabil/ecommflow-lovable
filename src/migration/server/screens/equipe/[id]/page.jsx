import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import Link from '@/migration/link';
import { notFound } from '@/migration/server/navigation.server';
import { exigirGestor } from '@/migration/server/auth.server';
import { q, q1 } from '@/migration/server/db.server';
import { fmtDataHora } from '@/migration/shared/format';
import { listarTarefas } from '@/migration/server/lib/tarefas';
import { TaskTable } from '@/migration/server/components/TaskTable';
export const metadata = { title: 'EcommFlow · Equipe' };
const ABAS = { abertas: 'Em aberto', aconf: 'A conferir', conf: '✔ Conferidas', todas: 'Todas' };
export default async function Pessoa({ params, searchParams }) {
    const s = await exigirGestor();
    const id = parseInt(params.id);
    if (!Number.isFinite(id))
        notFound();
    const o = await q1('SELECT nome, perfil, (SELECT count(*) FROM clientes WHERE operador_padrao = o.id AND ativo) AS empresas FROM operadores o WHERE id = $1 AND escritorio_id = $2', [id, s.esc]);
    if (!o)
        notFound();
    const aba = searchParams.aba && ABAS[searchParams.aba] ? searchParams.aba : 'abertas';
    const filtro = aba === 'abertas' ? {} : aba === 'todas' ? { status: 'todas' } : { atalho: aba };
    const [tarefas, cont, hist] = await Promise.all([
        listarTarefas(s, { operador: id, ...filtro }),
        q1(`SELECT count(*) FILTER (WHERE t.status NOT IN ('concluida','cancelada')) AS abertas,
              count(*) FILTER (WHERE t.status = 'concluida' AND t.conferida_por IS NULL) AS aconf,
              count(*) FILTER (WHERE t.conferida_por IS NOT NULL) AS conf, count(*) AS todas,
              count(*) FILTER (WHERE t.status = 'atrasada') AS atr,
              count(*) FILTER (WHERE t.status IN ('pendente','em_andamento') AND t.prazo = CURRENT_DATE) AS hoje
         FROM tarefas t JOIN departamentos d ON d.id = t.departamento_id WHERE t.operador_id = $1 AND NOT d.restrito_gestor`, [id]),
        q(`SELECT h.registrado_em, h.acao, h.detalhe, t.titulo, h.status_novo FROM historico_tarefas h JOIN tarefas t ON t.id = h.tarefa_id
        WHERE h.operador_id = $1 ORDER BY h.registrado_em DESC LIMIT 15`, [id]),
    ]);
    return (_jsxs(_Fragment, { children: [_jsx("div", { className: "filtros", children: _jsx(Link, { className: "btn gh", href: "/equipe", children: "\u2190 Voltar \u00E0 equipe" }) }), _jsxs("div", { className: "card", style: { marginBottom: 12, display: 'flex', gap: 18, alignItems: 'center', flexWrap: 'wrap' }, children: [_jsx("div", { style: { width: 52, height: 52, borderRadius: '50%', background: 'var(--pri)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 700 }, children: o.nome[0] }), _jsxs("div", { children: [_jsx("h3", { style: { margin: 0 }, children: o.nome }), _jsxs("span", { className: "desc", children: [o.perfil, " \u00B7 ", o.empresas, " empresas"] })] }), _jsx("div", { style: { display: 'flex', gap: 22, marginLeft: 'auto', flexWrap: 'wrap' }, children: [['Em aberto', cont?.abertas, ''], ['Vencem hoje', cont?.hoje, 'var(--bad)'], ['Atrasadas', cont?.atr, 'var(--bad)'], ['A conferir', cont?.aconf, '#ca8a04'], ['Conferidas', cont?.conf, 'var(--ok)']].map(([l, v, c]) => (_jsxs("div", { children: [_jsx("div", { className: "desc", children: l }), _jsx("div", { style: { fontSize: 22, fontWeight: 700, color: c || undefined }, children: v ?? 0 })] }, l))) })] }), _jsx("div", { className: "tabs", children: Object.entries(ABAS).map(([k, l]) => _jsxs(Link, { className: aba === k ? 'on' : '', href: `/equipe/${id}?aba=${k}`, children: [l, " (", cont?.[k] ?? 0, ")"] }, k)) }), _jsx(TaskTable, { tarefas: tarefas, sessao: s, back: `/equipe/${id}?aba=${aba}` }), _jsxs("div", { className: "card", style: { marginTop: 12 }, children: [_jsxs("h3", { children: ["\u00DAltimas a\u00E7\u00F5es de ", o.nome] }), _jsx("table", { children: _jsx("tbody", { children: hist.length ? hist.map((h, i) => _jsxs("tr", { children: [_jsx("td", { className: "desc", children: fmtDataHora(h.registrado_em) }), _jsxs("td", { children: [h.acao, h.detalhe ? `: ${h.detalhe}` : h.status_novo ? ` → ${h.status_novo}` : ''] }), _jsx("td", { children: h.titulo })] }, i))
                                : _jsx("tr", { children: _jsx("td", { className: "mut", children: "Nenhuma a\u00E7\u00E3o registrada." }) }) }) })] })] }));
}
