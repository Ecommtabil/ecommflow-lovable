import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { useFormState, useFormStatus } from '@/migration/react-dom';
import { entrar } from '@/migration/client/actions/auth';
function Botao() {
    const { pending } = useFormStatus();
    return _jsx("button", { className: "btn", style: { marginTop: 16, padding: 11 }, disabled: pending, children: pending ? 'Entrando…' : 'Entrar' });
}
export function LoginForm() {
    const [estado, acao] = useFormState(entrar, {});
    const [ver, setVer] = useState(false);
    return (_jsxs("form", { action: acao, children: [_jsx("label", { htmlFor: "usuario", children: "Usu\u00E1rio" }), _jsx("input", { id: "usuario", name: "usuario", autoComplete: "username", autoFocus: true, required: true }), _jsx("label", { htmlFor: "senha", children: "Senha" }), _jsxs("div", { style: { position: 'relative' }, children: [_jsx("input", { id: "senha", name: "senha", type: ver ? 'text' : 'password', autoComplete: "current-password", required: true, style: { width: '100%', paddingRight: 40 } }), _jsx("button", { type: "button", className: "olho", onClick: () => setVer(!ver), title: "Mostrar senha", children: "\uD83D\uDC41" })] }), _jsx("div", { className: "lerr", role: "alert", children: estado?.erro }), _jsx(Botao, {})] }));
}
