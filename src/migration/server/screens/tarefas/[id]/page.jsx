import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { notFound } from '@/migration/server/navigation.server';
import { exigirUsuario } from '@/migration/server/auth.server';
import { q, q1 } from '@/migration/server/db.server';
import { fmtDataHora, STATUS } from '@/migration/shared/format';
import { listarTarefas, pessoas } from '@/migration/server/lib/tarefas';
import { TaskTable } from '@/migration/server/components/TaskTable';
import { transferir } from '@/migration/server/actions/tarefas';
export const metadata = { title: 'EcommFlow · Tarefa' };
export default async function Detalhe({ params }) {
    const s = await exigirUsuario();
    const id = parseInt(params.id);
    if (!Number.isFinite(id))
        notFound();
    const meta = await q1('SELECT d.restrito_gestor AS restrito, t.operador_id FROM tarefas t JOIN departamentos d ON d.id = t.departamento_id WHERE t.id = $1 AND t.escritorio_id = $2', [id, s.esc]);
    if (!meta || (meta.restrito && !s.fin))
        notFound();
    const [t] = await listarTarefas(s, { id, status: 'todas', financeiro: meta.restrito });
    if (!t)
        notFound();
    const podeMexer = s.perfil === 'gestor' || t.operador_id === s.id;
    const [hist, ops] = await Promise.all([
        q(`SELECT h.registrado_em, o.nome AS quem, h.acao, h.status_anterior, h.status_novo, h.detalhe
         FROM historico_tarefas h LEFT JOIN operadores o ON o.id = h.operador_id WHERE h.tarefa_id = $1 ORDER BY h.registrado_em DESC, h.id DESC`, [id]),
        pessoas(s),
    ]);
    const destinos = ops.filter((o) => o.id !== t.operador_id && (!t.restrito || o.fin));
    return (_jsxs(_Fragment, { children: [_jsx("h2", { style: { margin: '0 0 14px' }, children: t.titulo }), _jsx(TaskTable, { tarefas: [t], sessao: s, back: `/tarefas/${id}` }), _jsxs("div", { className: "grid2", style: { marginTop: 12 }, children: [_jsxs("div", { className: "card", id: "transferir", children: [_jsxs("h3", { children: [s.perfil === 'gestor' ? 'Reatribuir' : 'Transferir', " tarefa"] }), podeMexer && t.status !== 'concluida' ? (_jsxs("form", { action: transferir, className: "form", children: [_jsx("input", { type: "hidden", name: "id", value: t.id }), _jsx("input", { type: "hidden", name: "back", value: `/tarefas/${id}` }), _jsxs("p", { className: "mut", children: ["Respons\u00E1vel atual: ", _jsx("b", { children: t.responsavel })] }), _jsx("label", { children: "Novo respons\u00E1vel" }), _jsxs("select", { name: "para", required: true, defaultValue: "", children: [_jsx("option", { value: "", disabled: true, children: "Selecione\u2026" }), ['gestor', 'operador'].map((p) => (_jsx("optgroup", { label: p === 'gestor' ? 'Gestores' : 'Operadores', children: destinos.filter((o) => o.perfil === p).map((o) => _jsx("option", { value: o.id, children: o.nome }, o.id)) }, p)))] }), _jsx("label", { children: "Motivo (opcional)" }), _jsx("input", { name: "motivo", maxLength: 300 }), _jsx("button", { className: "btn", style: { marginTop: 12 }, children: "Transferir" })] })) : _jsx("p", { className: "mut", children: "Esta tarefa n\u00E3o pode ser transferida por voc\u00EA." })] }), _jsxs("div", { className: "card", children: [_jsx("h3", { children: "Hist\u00F3rico" }), _jsx("div", { className: "tblwrap", style: { maxHeight: 360, overflow: 'auto' }, children: _jsx("table", { children: _jsx("tbody", { children: hist.map((h, i) => (_jsxs("tr", { children: [_jsx("td", { className: "desc", style: { whiteSpace: 'nowrap' }, children: fmtDataHora(h.registrado_em) }), _jsx("td", { children: h.quem || 'Sistema' }), _jsx("td", { children: h.acao === 'status' ? `${STATUS[h.status_anterior || ''] || ''} → ${STATUS[h.status_novo || '']}` : h.acao === 'criada' ? 'Criada' : `${h.acao}: ${h.detalhe || ''}` })] }, i))) }) }) })] })] })] }));
}
