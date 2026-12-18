import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import Link from '@/migration/link';
import { Suspense } from 'react';
import { exigirUsuario } from '@/migration/server/auth.server';
import { q1 } from '@/migration/server/db.server';
import { sair } from '@/migration/server/actions/auth';
import { Flash } from '@/migration/server/islands/components_Flash';
import { Logo, OndasMenu } from '@/migration/server/components/Logo';
import { NavLinks } from '@/migration/server/islands/app_(app)_NavLinks';
export const dynamic = 'force-dynamic';
export default async function AppLayout({ children }) {
    const s = await exigirUsuario();
    const gestor = s.perfil === 'gestor';
    const al = await q1(`SELECT count(*) FILTER (WHERE t.prazo = CURRENT_DATE) AS hoje,
            count(*) FILTER (WHERE t.prazo BETWEEN CURRENT_DATE + 1 AND CURRENT_DATE + 3) AS breve,
            (SELECT count(*) FROM boletos b WHERE b.escritorio_id = $2 AND $3 AND b.gerado_em IS NOT NULL AND b.pago_em IS NULL AND b.vencimento < CURRENT_DATE) AS fin,
            string_agg(DISTINCT t.titulo, ' · ') FILTER (WHERE t.prazo = CURRENT_DATE) AS titulos
       FROM tarefas t JOIN departamentos d ON d.id = t.departamento_id
      WHERE t.operador_id = $1 AND NOT d.restrito_gestor AND t.status IN ('pendente','em_andamento')`, [s.id, s.esc, s.fin]);
    return (_jsxs("div", { className: "app", children: [_jsxs("nav", { children: [_jsxs("div", { className: "nbrand", children: [_jsx(Logo, { size: 32 }), _jsxs("div", { children: [_jsx("b", { children: "EcommFlow" }), _jsx("span", { children: s.escNome })] })] }), _jsx(NavLinks, { gestor: gestor, fin: s.fin, alertas: (al?.hoje ?? 0) + (al?.breve ?? 0), vencidos: al?.fin ?? 0 }), _jsx(OndasMenu, {})] }), _jsxs("main", { children: [_jsxs("header", { children: [_jsx("div", {}), _jsxs("div", { style: { display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }, children: [_jsx(Link, { className: "btn", href: "/tarefas/nova", children: "+ Nova tarefa" }), _jsxs("span", { children: ["\uD83D\uDC64 ", _jsx("b", { children: s.nome }), " ", _jsxs("span", { className: "desc", children: ["(", s.perfil, ")"] })] }), _jsx(Link, { className: "btn sm gh", href: "/conta", children: "Minha conta" }), _jsx("form", { action: sair, children: _jsx("button", { className: "btn sm gh", children: "Sair" }) })] })] }), _jsx(Suspense, { children: _jsx(Flash, {}) }), !!al?.hoje && (_jsxs(Link, { href: "/minhas?atalho=hoje", className: "alerta hoje", style: { textDecoration: 'none' }, children: [_jsx("span", { className: "ic", children: "\uD83D\uDEA8" }), _jsxs("span", { children: ["ATEN\u00C7\u00C3O: voc\u00EA tem ", _jsxs("b", { children: [al.hoje, " tarefa", al.hoje > 1 ? 's' : '', " vencendo HOJE"] }), ": ", al.titulos] }), _jsx("span", { className: "vr", children: "Ver agora \u2192" })] })), !!al?.breve && (_jsxs(Link, { href: "/minhas?atalho=breve", className: "alerta breve", style: { textDecoration: 'none' }, children: [_jsx("span", { className: "ic", children: "\u23F0" }), _jsxs("span", { children: [_jsxs("b", { children: [al.breve, " tarefa", al.breve > 1 ? 's' : ''] }), " vence", al.breve > 1 ? 'm' : '', " nos pr\u00F3ximos 3 dias"] }), _jsx("span", { className: "vr", children: "Ver \u2192" })] })), children] })] }));
}
