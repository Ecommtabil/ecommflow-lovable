import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import Link from '@/migration/link';
import { exigirUsuario } from '@/migration/server/auth.server';
export const metadata = { title: 'EcommFlow · Ferramentas' };
export default async function Ferramentas() {
    await exigirUsuario();
    return (_jsxs(_Fragment, { children: [_jsx("h2", { style: { margin: '0 0 4px' }, children: "\uD83E\uDDF0 Ferramentas" }), _jsx("p", { className: "mut", style: { margin: '0 0 16px' }, children: "Ferramentas de apura\u00E7\u00E3o que substituem as planilhas do dia a dia." }), _jsx("div", { className: "kpis", style: { gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))' }, children: _jsxs("div", { className: "card", children: [_jsx("h3", { children: "\uD83E\uDDEE C\u00E1lculo do Simples Nacional" }), _jsx("p", { className: "desc", style: { minHeight: 54 }, children: "DAS m\u00EAs a m\u00EAs por anexo, com receita segregada (ST de ICMS, monof\u00E1sico e reten\u00E7\u00E3o de ISS), RBT12 autom\u00E1tico e partilha por tributo." }), _jsx(Link, { className: "btn", href: "/ferramentas/simples-nacional", children: "Abrir calculadora" })] }) })] }));
}
