import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { exigirUsuario } from '@/migration/server/auth.server';
import { alterarMinhaSenha } from '@/migration/server/actions/cadastros';
export const metadata = { title: 'EcommFlow · Minha conta' };
export default async function Conta() {
    const s = await exigirUsuario();
    return (_jsxs(_Fragment, { children: [_jsx("h2", { style: { margin: '0 0 14px' }, children: "Minha conta" }), _jsxs("div", { className: "card form", children: [_jsxs("p", { children: [_jsx("b", { children: s.nome }), " ", _jsxs("span", { className: "desc", children: ["(", s.perfil, ") \u00B7 ", s.escNome] })] }), _jsx("h3", { style: { marginTop: 18 }, children: "Alterar senha" }), _jsxs("form", { action: alterarMinhaSenha, autoComplete: "off", children: [_jsx("input", { type: "hidden", name: "back", value: "/conta" }), _jsx("label", { children: "Senha atual" }), _jsx("input", { type: "password", name: "atual", required: true, autoComplete: "current-password" }), _jsx("label", { children: "Nova senha" }), _jsx("input", { type: "password", name: "nova", required: true, minLength: 8, autoComplete: "new-password" }), _jsx("label", { children: "Confirme a nova senha" }), _jsx("input", { type: "password", name: "confirma", required: true, minLength: 8, autoComplete: "new-password" }), _jsx("p", { className: "desc", children: "M\u00EDnimo de 8 caracteres, com letras e n\u00FAmeros." }), _jsx("button", { className: "btn", style: { marginTop: 12 }, children: "Alterar senha" })] })] })] }));
}
