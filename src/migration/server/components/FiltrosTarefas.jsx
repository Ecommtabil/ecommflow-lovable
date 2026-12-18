import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import Link from '@/migration/link';
import { STATUS } from '@/migration/shared/format';
import { ATALHOS } from '@/migration/server/lib/tarefas';
/** Barra de filtros (GET) usada em Minhas tarefas, Todas as tarefas e Financeiro. */
export function FiltrosTarefas({ sp, deps, titulos, operadores, base, total }) {
    const algum = sp.dep || sp.titulo || sp.status || sp.q || sp.atalho || sp.operador;
    return (_jsxs("form", { className: "filtros", action: base, children: [sp.atalho && _jsx("input", { type: "hidden", name: "atalho", value: sp.atalho }), deps && (_jsxs("select", { name: "dep", defaultValue: sp.dep || '', children: [_jsx("option", { value: "", children: "Todos os departamentos" }), deps.map((d) => _jsx("option", { value: d.id, children: d.nome }, d.id))] })), titulos && (_jsxs("select", { name: "titulo", defaultValue: sp.titulo || '', children: [_jsx("option", { value: "", children: "Todas as tarefas" }), titulos.map((t) => _jsxs("option", { value: t.titulo, children: [t.titulo, " (", t.abertas, ")"] }, t.titulo))] })), operadores && (_jsxs("select", { name: "operador", defaultValue: sp.operador || '', children: [_jsx("option", { value: "", children: "Todos os respons\u00E1veis" }), operadores.map((o) => _jsx("option", { value: o.id, children: o.nome }, o.id))] })), _jsxs("select", { name: "status", defaultValue: sp.status || '', children: [_jsx("option", { value: "", children: "Em aberto" }), Object.entries(STATUS).map(([k, v]) => _jsx("option", { value: k, children: v }, k)), _jsx("option", { value: "todas", children: "Todos os status" })] }), _jsx("input", { name: "q", placeholder: "\uD83D\uDD0E Buscar empresa, CNPJ ou tarefa", defaultValue: sp.q || '', style: { minWidth: 230 } }), _jsx("button", { className: "btn sm", children: "Filtrar" }), algum && _jsx(Link, { className: "btn sm gh", href: base, children: "\u2715 Limpar" }), sp.atalho && ATALHOS[sp.atalho] && _jsxs("span", { className: "chip", children: ["Filtro: ", _jsx("b", { children: ATALHOS[sp.atalho].rotulo })] }), _jsxs("span", { className: "mut right", style: { alignSelf: 'center' }, children: [total, " tarefa(s)"] })] }));
}
export function urlAtual(base, sp) {
    const u = new URLSearchParams(Object.entries(sp).filter(([k, v]) => v && k !== 'm'));
    return `${base}${u.size ? `?${u}` : ''}`;
}
