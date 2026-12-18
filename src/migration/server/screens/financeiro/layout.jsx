import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { exigirFinanceiro } from '@/migration/server/auth.server';
import { FinTabs } from '@/migration/server/islands/app_(app)_financeiro_FinTabs';
export default async function FinLayout({ children }) {
    await exigirFinanceiro();
    return (_jsxs(_Fragment, { children: [_jsx("h2", { style: { margin: '0 0 14px' }, children: "\uD83D\uDCB0 M\u00F3dulo Financeiro" }), _jsx(FinTabs, {}), children] }));
}
