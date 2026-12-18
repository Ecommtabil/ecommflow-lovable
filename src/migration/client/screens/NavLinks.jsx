import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import Link from '@/migration/link';
import { usePathname } from '@/migration/navigation';
export function NavLinks({ gestor, fin, alertas, vencidos }) {
    const p = usePathname();
    const L = (href, ic, txt, badge) => (_jsxs(Link, { href: href, className: `nav-link ${p === href || (href !== '/dashboard' && p.startsWith(href + '/')) ? 'on' : ''}`, children: [ic, " ", _jsxs("span", { className: "t", children: [txt, !!badge && _jsx("span", { className: "nbadge", children: badge })] })] }));
    return (_jsxs(_Fragment, { children: [L('/dashboard', '📊', 'Dashboard'), L('/minhas', '✅', 'Minhas tarefas', alertas), gestor && (_jsxs(_Fragment, { children: [L('/equipe', '👀', 'Equipe'), L('/tarefas', '🗂️', 'Todas as tarefas'), L('/rotinas', '🔁', 'Rotinas'), L('/cadastros', '👥', 'Cadastros'), L('/historico', '🕓', 'Histórico')] })), _jsx("div", { className: "navsep", children: _jsx("span", { className: "t", children: "FERRAMENTAS" }) }), L('/ferramentas', '🧰', 'Ferramentas'), fin && (_jsxs(_Fragment, { children: [_jsx("div", { className: "navsep", children: _jsx("span", { className: "t", children: "M\u00D3DULO FINANCEIRO" }) }), L('/financeiro', '💰', 'Financeiro', vencidos)] }))] }));
}
