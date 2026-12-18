import { jsx as _jsx } from "react/jsx-runtime";
import Link from '@/migration/link';
import { usePathname } from '@/migration/navigation';
const ABAS = [
    ['/financeiro', '📊 Painel'],
    ['/financeiro/boletos', '🧾 Boletos'],
    ['/financeiro/cobrancas', '👥 Clientes de cobrança'],
    ['/financeiro/tarefas', '✅ Tarefas'],
    ['/financeiro/conciliacao', '📎 Conciliar PDFs'],
];
export function FinTabs() {
    const p = usePathname();
    return (_jsx("div", { className: "tabs", children: ABAS.map(([h, l]) => _jsx(Link, { href: h, className: (h === '/financeiro' ? p === h : p.startsWith(h)) ? 'on' : '', children: l }, h)) }));
}
