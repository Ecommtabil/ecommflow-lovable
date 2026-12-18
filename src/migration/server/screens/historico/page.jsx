import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import Link from '@/migration/link';
import { exigirGestor } from '@/migration/server/auth.server';
import { q } from '@/migration/server/db.server';
import { fmtDataHora, STATUS } from '@/migration/shared/format';
export const metadata = { title: 'EcommFlow · Histórico' };
export default async function Historico() {
    const s = await exigirGestor();
    const H = await q(`SELECT h.registrado_em, o.nome AS quem, h.acao, h.detalhe, h.status_anterior, h.status_novo, t.id AS tarefa_id, t.titulo, c.razao_social AS cliente
       FROM historico_tarefas h JOIN tarefas t ON t.id = h.tarefa_id JOIN departamentos d ON d.id = t.departamento_id
       LEFT JOIN operadores o ON o.id = h.operador_id LEFT JOIN clientes c ON c.id = t.cliente_id
      WHERE t.escritorio_id = $1 AND h.operador_id IS NOT NULL
      ORDER BY h.registrado_em DESC, h.id DESC LIMIT 300`, [s.esc]);
    return (_jsxs(_Fragment, { children: [_jsx("h2", { style: { margin: '0 0 14px' }, children: "Hist\u00F3rico" }), _jsx("p", { className: "mut", children: "\u00DAltimas 300 a\u00E7\u00F5es feitas por usu\u00E1rios (a\u00E7\u00F5es autom\u00E1ticas do sistema n\u00E3o aparecem aqui)." }), _jsx("div", { className: "card tblwrap", children: _jsxs("table", { children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Quando" }), _jsx("th", { children: "Quem" }), _jsx("th", { children: "A\u00E7\u00E3o" }), _jsx("th", { children: "Tarefa" }), _jsx("th", { children: "Cliente" })] }) }), _jsx("tbody", { children: H.length ? H.map((h, i) => (_jsxs("tr", { children: [_jsx("td", { className: "desc", style: { whiteSpace: 'nowrap' }, children: fmtDataHora(h.registrado_em) }), _jsx("td", { children: h.quem }), _jsx("td", { children: h.acao === 'status' ? `${STATUS[h.status_anterior || ''] ?? ''} → ${STATUS[h.status_novo || '']}` : h.acao === 'criada' ? 'Criou a tarefa' : `${h.acao}${h.detalhe ? `: ${h.detalhe}` : ''}` }), _jsx("td", { children: _jsx(Link, { href: `/tarefas/${h.tarefa_id}`, children: h.titulo }) }), _jsx("td", { children: h.cliente || '—' })] }, i))) : _jsx("tr", { children: _jsx("td", { colSpan: 5, className: "mut", children: "Nenhuma a\u00E7\u00E3o registrada ainda." }) }) })] }) })] }));
}
