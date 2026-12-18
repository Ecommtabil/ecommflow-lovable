import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { notFound } from '@/migration/server/navigation.server';
import { exigirGestor } from '@/migration/server/auth.server';
import { q1 } from '@/migration/server/db.server';
import { salvarUsuario } from '@/migration/server/actions/cadastros';
export const metadata = { title: 'EcommFlow · Usuário' };
export default async function Usuario({ params }) {
    const s = await exigirGestor();
    const novo = params.id === 'novo';
    const id = novo ? null : parseInt(params.id);
    if (!novo && !Number.isFinite(id))
        notFound();
    const u = novo ? null : await q1('SELECT nome, usuario, email, perfil, ativo, acesso_financeiro AS fin FROM operadores WHERE id = $1 AND escritorio_id = $2', [id, s.esc]);
    if (!novo && !u)
        notFound();
    return (_jsxs(_Fragment, { children: [_jsx("h2", { style: { margin: '0 0 14px' }, children: novo ? 'Novo usuário' : 'Editar usuário' }), _jsxs("form", { action: salvarUsuario, className: "card form", autoComplete: "off", children: [id && _jsx("input", { type: "hidden", name: "id", value: id }), _jsx("input", { type: "hidden", name: "back", value: novo ? '/cadastros/usuarios/novo' : `/cadastros/usuarios/${id}` }), _jsxs("div", { className: "row", children: [_jsxs("div", { children: [_jsx("label", { children: "Nome *" }), _jsx("input", { name: "nome", required: true, defaultValue: u?.nome })] }), _jsxs("div", { children: [_jsx("label", { children: "Usu\u00E1rio (login) *" }), _jsx("input", { name: "usuario", required: true, pattern: "[A-Za-z0-9._\\-]{3,40}", defaultValue: u?.usuario })] })] }), _jsxs("div", { className: "row", children: [_jsxs("div", { children: [_jsx("label", { children: "E-mail" }), _jsx("input", { type: "email", name: "email", defaultValue: u?.email ?? '' })] }), _jsxs("div", { children: [_jsx("label", { children: "Perfil" }), _jsxs("select", { name: "perfil", defaultValue: u?.perfil ?? 'operador', children: [_jsx("option", { value: "operador", children: "Operador" }), _jsx("option", { value: "gestor", children: "Gestor" })] })] })] }), _jsx("label", { children: novo ? 'Senha inicial *' : 'Nova senha (deixe em branco para manter)' }), _jsx("input", { type: "password", name: "senha", autoComplete: "new-password", minLength: 8, required: novo }), _jsx("p", { className: "desc", children: "M\u00EDnimo de 8 caracteres, com letras e n\u00FAmeros. Oriente o usu\u00E1rio a trocar a senha em \u201CMinha conta\u201D." }), s.fin && (_jsxs(_Fragment, { children: [_jsx("input", { type: "hidden", name: "fin_presente", value: "1" }), _jsxs("label", { style: { display: 'flex', gap: 8, alignItems: 'center', color: 'var(--tx)' }, children: [_jsx("input", { type: "checkbox", name: "acesso_financeiro", defaultChecked: u?.fin ?? false, style: { width: 'auto' } }), " \uD83D\uDCB0 Acesso ao M\u00F3dulo Financeiro"] })] })), _jsxs("label", { style: { display: 'flex', gap: 8, alignItems: 'center', color: 'var(--tx)' }, children: [_jsx("input", { type: "checkbox", name: "ativo", defaultChecked: u ? u.ativo : true, style: { width: 'auto' } }), " Acesso ativo"] }), _jsx("button", { className: "btn", style: { marginTop: 16 }, children: "Salvar" })] })] }));
}
