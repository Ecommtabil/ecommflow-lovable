import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { notFound } from '@/migration/server/navigation.server';
import { exigirGestor } from '@/migration/server/auth.server';
import { q, q1 } from '@/migration/server/db.server';
import { departamentos, pessoas } from '@/migration/server/lib/tarefas';
import { salvarRotina } from '@/migration/server/actions/tarefas';
export const metadata = { title: 'EcommFlow · Editar rotina' };
export default async function EditarRotina({ params }) {
    const s = await exigirGestor();
    const id = parseInt(params.id);
    if (!Number.isFinite(id))
        notFound();
    const r = await q1(`SELECT r.*, c.razao_social AS cliente FROM rotinas r LEFT JOIN clientes c ON c.id = r.cliente_id
      JOIN departamentos d ON d.id = r.departamento_id WHERE r.id = $1 AND r.escritorio_id = $2 AND NOT d.restrito_gestor`, [id, s.esc]);
    if (!r)
        notFound();
    const [deps, ops, etapas] = await Promise.all([departamentos(s), pessoas(s), q('SELECT nome FROM rotina_etapas WHERE rotina_id = $1 ORDER BY ordem', [id])]);
    return (_jsxs(_Fragment, { children: [_jsx("h2", { style: { margin: '0 0 14px' }, children: "Editar rotina" }), _jsxs("form", { action: salvarRotina, className: "card form", children: [_jsx("input", { type: "hidden", name: "id", value: id }), _jsx("input", { type: "hidden", name: "back", value: `/rotinas/${id}` }), _jsxs("p", { className: "mut", children: ["Cliente: ", _jsx("b", { children: r.cliente || 'Interna' })] }), _jsx("label", { children: "T\u00EDtulo *" }), _jsx("input", { name: "titulo", required: true, defaultValue: r.titulo }), _jsxs("div", { className: "row", children: [_jsxs("div", { children: [_jsx("label", { children: "Departamento" }), _jsx("select", { name: "departamento", defaultValue: r.departamento_id, children: deps.map((d) => _jsx("option", { value: d.id, children: d.nome }, d.id)) })] }), _jsxs("div", { children: [_jsx("label", { children: "Respons\u00E1vel" }), _jsxs("select", { name: "responsavel", defaultValue: r.operador_id ?? '', children: [_jsx("option", { value: "", children: "Respons\u00E1vel padr\u00E3o do cliente" }), ops.map((o) => _jsx("option", { value: o.id, children: o.nome }, o.id))] })] })] }), _jsxs("div", { className: "row", children: [_jsxs("div", { children: [_jsx("label", { children: "Dia do m\u00EAs" }), _jsx("input", { type: "number", name: "dia_mes", min: 1, max: 31, defaultValue: r.dia_mes ?? '' })] }), _jsxs("div", { children: [_jsx("label", { children: "Prioridade" }), _jsxs("select", { name: "prioridade", defaultValue: r.prioridade, children: [_jsx("option", { value: "alta", children: "Alta" }), _jsx("option", { value: "media", children: "M\u00E9dia" }), _jsx("option", { value: "baixa", children: "Baixa" })] })] })] }), _jsx("label", { children: "Descri\u00E7\u00E3o" }), _jsx("input", { name: "descricao", defaultValue: r.descricao ?? '' }), _jsxs("label", { children: ["Etapas / checklist ", _jsx("span", { className: "desc", children: "(uma por linha)" })] }), _jsx("textarea", { name: "etapas", rows: 4, defaultValue: etapas.map((e) => e.nome).join('\n') }), [['exige_conferencia', '🔎 Exige conferência do gestor', r.exige_conferencia], ['ativa', 'Rotina ativa', r.ativa], ['aplicar', 'Aplicar também às tarefas em aberto desta rotina', true]].map(([n, l, v]) => (_jsxs("label", { style: { display: 'flex', gap: 8, alignItems: 'center', color: 'var(--tx)' }, children: [_jsx("input", { type: "checkbox", name: n, defaultChecked: v, style: { width: 'auto' } }), " ", l] }, n))), _jsx("button", { className: "btn", style: { marginTop: 16 }, children: "Salvar" })] })] }));
}
