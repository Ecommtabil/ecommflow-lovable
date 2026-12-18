import { jsx as _jsx } from "react/jsx-runtime";
import { exigirFinanceiro } from '@/migration/server/auth.server';
import { Conciliacao } from '@/migration/server/islands/app_(app)_financeiro_conciliacao_Conciliacao';
export const metadata = { title: 'EcommFlow · Conciliar boletos' };
export default async function Page() {
    await exigirFinanceiro();
    return _jsx(Conciliacao, {});
}
