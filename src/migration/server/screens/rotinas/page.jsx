import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import Link from '@/migration/link';
import { exigirGestor } from '@/migration/server/auth.server';
import { q } from '@/migration/server/db.server';
import { fmtData } from '@/migration/shared/format';
import { alternarRotina, excluirRotina } from '@/migration/server/actions/tarefas';
import { BotaoConfirmar } from '@/migration/server/islands/components_BotaoConfirmar';
export const metadata = { title: 'EcommFlow · Rotinas' };
const SEM = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
export default async function Rotinas({ searchParams: sp }) {
    const s = await exigirGestor();
    const R = await q(`SELECT r.id, r.titulo, d.nome AS departamento, c.razao_social AS cliente, COALESCE(o.nome, op.nome) AS responsavel,
            r.periodicidade, r.dia_mes, r.dia_semana, r.ativa, r.exige_conferencia,
            (SELECT count(*) FROM rotina_etapas e WHERE e.rotina_id = r.id) AS etapas,
            CASE WHEN r.ativa THEN proximo_prazo(r, CURRENT_DATE) END AS proximo
       FROM rotinas r JOIN departamentos d ON d.id = r.departamento_id
       LEFT JOIN clientes c ON c.id = r.cliente_id LEFT JOIN operadores o ON o.id = r.operador_id LEFT JOIN operadores op ON op.id = c.operador_padrao
      WHERE r.escritorio_id = $1 AND NOT d.restrito_gestor AND ($2 = '' OR c.razao_social ILIKE '%' || $2 || '%' OR r.titulo ILIKE '%' || $2 || '%')
        AND ($3 = '' OR r.titulo = $3)
      ORDER BY r.titulo, c.razao_social`, [s.esc, sp.q || '', sp.titulo || '']);
    const titulos = [...new Set(R.map((r) => r.titulo))];
    const rec = (r) => r.periodicidade === 'mensal' ? `Mensal, dia ${r.dia_mes}` : r.periodicidade === 'semanal' ? `Semanal, ${SEM[r.dia_semana ?? 1]}`
        : r.periodicidade === 'diaria' ? 'Diária (dias úteis)' : `${r.periodicidade[0].toUpperCase()}${r.periodicidade.slice(1)}, dia ${r.dia_mes}`;
    return (_jsxs(_Fragment, { children: [_jsx("h2", { style: { margin: '0 0 14px' }, children: "Rotinas recorrentes" }), _jsxs("form", { className: "filtros", children: [_jsxs("select", { name: "titulo", defaultValue: sp.titulo || '', children: [_jsx("option", { value: "", children: "Todas as rotinas" }), titulos.map((t) => _jsx("option", { children: t }, t))] }), _jsx("input", { name: "q", placeholder: "\uD83D\uDD0E Buscar empresa ou rotina", defaultValue: sp.q || '' }), _jsx("button", { className: "btn sm", children: "Filtrar" }), _jsxs("span", { className: "mut right", style: { alignSelf: 'center' }, children: [R.filter((r) => r.ativa).length, " ativas \u00B7 ", R.filter((r) => !r.ativa).length, " pausadas \u00B7 nova rotina em ", _jsx("b", { children: "+ Nova tarefa \u2192 Recorrente" })] })] }), _jsx("div", { className: "card tblwrap", children: _jsxs("table", { children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Rotina" }), _jsx("th", { children: "Depto" }), _jsx("th", { children: "Cliente" }), _jsx("th", { children: "Respons\u00E1vel" }), _jsx("th", { children: "Recorr\u00EAncia" }), _jsx("th", { children: "Pr\u00F3xima" }), _jsx("th", { children: "Status" }), _jsx("th", { children: "A\u00E7\u00F5es" })] }) }), _jsx("tbody", { children: R.map((r) => (_jsxs("tr", { style: r.ativa ? undefined : { opacity: 0.55 }, children: [_jsxs("td", { children: [r.exige_conferencia ? '🔎 ' : '', r.titulo, r.etapas > 0 && _jsxs("div", { className: "desc", children: [r.etapas, " etapas"] })] }), _jsx("td", { children: _jsx("span", { className: "tag dep", children: r.departamento }) }), _jsx("td", { children: r.cliente || 'Interna' }), _jsx("td", { children: r.responsavel || '—' }), _jsx("td", { children: rec(r) }), _jsx("td", { children: fmtData(r.proximo) }), _jsx("td", { children: _jsx("span", { className: `tag ${r.ativa ? 'concluida' : 'pendente'}`, children: r.ativa ? 'Ativa' : 'Pausada' }) }), _jsxs("td", { style: { whiteSpace: 'nowrap' }, children: [_jsx(Link, { className: "btn sm gh", href: `/rotinas/${r.id}`, children: "\u270E Editar" }), ' ', _jsxs("form", { action: alternarRotina, className: "inline", children: [_jsx("input", { type: "hidden", name: "id", value: r.id }), _jsx("input", { type: "hidden", name: "back", value: "/rotinas" }), _jsx("button", { className: "btn sm gh", children: r.ativa ? '⏸ Pausar' : '▶ Retomar' })] }), ' ', _jsxs("form", { action: excluirRotina, className: "inline", children: [_jsx("input", { type: "hidden", name: "id", value: r.id }), _jsx("input", { type: "hidden", name: "back", value: "/rotinas" }), _jsx(BotaoConfirmar, { title: "Excluir rotina", mensagem: `Excluir a rotina "${r.titulo}"${r.cliente ? ` de ${r.cliente}` : ''}?\n\nAs tarefas em aberto serão removidas; as concluídas ficam no histórico.`, children: "\uD83D\uDDD1" })] })] })] }, r.id))) })] }) })] }));
}
