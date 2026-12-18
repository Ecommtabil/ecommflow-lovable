import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { notFound } from '@/migration/server/navigation.server';
import { exigirFinanceiro } from '@/migration/server/auth.server';
import { q, q1 } from '@/migration/server/db.server';
import { clientesOpcoes } from '@/migration/server/lib/tarefas';
import { excluirCobranca, salvarCobranca } from '@/migration/server/actions/financeiro';
import { BotaoConfirmar } from '@/migration/server/islands/components_BotaoConfirmar';
import { SQL_COBRANCAS } from '@/migration/shared/cobrancas';
import { CobrancaCampos } from '@/migration/server/islands/app_(app)_financeiro_cobrancas_[id]_CobrancaCampos';
export const metadata = { title: 'EcommFlow · Cobrança' };
export default async function EditarCobranca({ params }) {
    const s = await exigirFinanceiro();
    const nova = params.id === 'nova';
    const id = nova ? null : parseInt(params.id);
    if (!nova && !Number.isFinite(id))
        notFound();
    const c = nova ? null : await q1(`${SQL_COBRANCAS} AND r.cobranca_id = $2 GROUP BY r.cobranca_id, r.cliente_id, c.razao_social, c.cnpj`, [s.esc, id]);
    if (!nova && !c)
        notFound();
    const [gestores, clientes] = await Promise.all([
        q('SELECT id, nome FROM operadores WHERE escritorio_id = $1 AND ativo AND acesso_financeiro ORDER BY nome', [s.esc]),
        clientesOpcoes(s),
    ]);
    const hoje = new Date(Date.now() - 3 * 3600e3).toISOString().slice(0, 10);
    return (_jsxs(_Fragment, { children: [_jsxs("form", { action: salvarCobranca, className: "card form", children: [_jsx("h3", { children: nova ? 'Novo cliente / boleto' : `Editar cobrança · ${c.razao_social}` }), id && _jsx("input", { type: "hidden", name: "cobranca", value: id }), _jsx("input", { type: "hidden", name: "back", value: nova ? '/financeiro/cobrancas/nova' : `/financeiro/cobrancas/${id}` }), _jsx(CobrancaCampos, { nova: nova, clientes: clientes, tipoInicial: c?.tipo ?? 'mensal', hoje: hoje }), _jsxs("div", { className: "row", children: [_jsxs("div", { children: [_jsx("label", { children: "Valor do boleto (R$) *" }), _jsx("input", { name: "valor", required: true, inputMode: "decimal", placeholder: "0,00", defaultValue: c ? c.valor.toFixed(2).replace('.', ',') : '' })] }), _jsxs("div", { children: [_jsx("label", { children: "Respons\u00E1vel" }), _jsx("select", { name: "responsavel", defaultValue: c?.operador_id ?? s.id, children: gestores.map((g) => _jsx("option", { value: g.id, children: g.nome }, g.id)) })] })] }), (!c || c.tipo === 'mensal') && (_jsxs("div", { className: "row", "data-tipo": "mensal", children: [_jsxs("div", { children: [_jsx("label", { children: "Vencimento do boleto (dia)" }), _jsx("input", { type: "number", name: "dia_vencimento", min: 1, max: 31, defaultValue: c?.dia_vencimento ?? 10 })] }), _jsxs("div", { children: [_jsx("label", { children: "Gerar boleto (dia)" }), _jsx("input", { type: "number", name: "dia_gerar", min: 1, max: 31, defaultValue: c?.dia_gerar ?? 1, placeholder: "1" })] }), _jsxs("div", { children: [_jsx("label", { children: "Enviar boleto (dia)" }), _jsx("input", { type: "number", name: "dia_enviar", min: 1, max: 31, defaultValue: c?.dia_enviar ?? '', placeholder: "2 dias antes do venc." })] })] })), _jsx("label", { children: "Observa\u00E7\u00E3o" }), _jsx("input", { name: "observacao", defaultValue: c?.observacao ?? '', placeholder: "Ex.: mensalidade cont\u00E1bil, honor\u00E1rio extra\u2026" }), !nova && (_jsxs("label", { style: { display: 'flex', gap: 8, alignItems: 'center', color: 'var(--tx)' }, children: [_jsx("input", { type: "checkbox", name: "aplicar", defaultChecked: true, style: { width: 'auto' } }), " Atualizar tamb\u00E9m o boleto e as tarefas em aberto"] })), _jsx("p", { className: "desc", children: "Padr\u00E3o: gerar todo dia 01 e enviar 2 dias antes do vencimento (deixe \u201CEnviar\u201D em branco)." }), _jsx("button", { className: "btn", style: { marginTop: 16 }, children: "Salvar" })] }), !nova && (_jsxs("form", { action: excluirCobranca, style: { marginTop: 12 }, children: [_jsx("input", { type: "hidden", name: "cobranca", value: id }), _jsx("input", { type: "hidden", name: "back", value: `/financeiro/cobrancas/${id}` }), _jsx(BotaoConfirmar, { className: "btn gh", title: "Excluir cobran\u00E7a", mensagem: `Excluir esta cobrança?\n\nSerão removidas as rotinas, as tarefas em aberto e os boletos não enviados. O histórico (enviados/recebidos e tarefas concluídas) é mantido.`, children: "\uD83D\uDDD1 Excluir cobran\u00E7a" })] }))] }));
}
