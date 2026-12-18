import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import Link from '@/migration/link';
import { notFound } from '@/migration/server/navigation.server';
import { ehGestor, exigirUsuario } from '@/migration/server/auth.server';
import { carregarCalculo, tabelasDoEscritorio } from '@/migration/server/lib/simples/servidor';
import { SimplesApp } from '@/migration/server/islands/app_(app)_ferramentas_simples-nacional_[id]_SimplesApp';
export const metadata = { title: 'EcommFlow · Simples Nacional' };
export default async function EmpresaSimples({ params, searchParams: sp }) {
    const s = await exigirUsuario();
    const id = parseInt(params.id);
    if (!Number.isFinite(id))
        notFound();
    const [c, tabelas] = await Promise.all([carregarCalculo(s.esc, id), tabelasDoEscritorio(s.esc)]);
    if (!c)
        return (_jsxs("p", { children: ["C\u00E1lculo n\u00E3o encontrado. ", _jsx(Link, { href: "/ferramentas/simples-nacional", children: "Voltar para a lista" })] }));
    return (_jsx(SimplesApp, { id: c.id, empresa: { razao: c.razao_social, cnpj: c.cnpj }, dadosIniciais: c.dados, tabelas: tabelas, gestor: ehGestor(s), abaInicial: sp.aba, versaoInicial: sp.versao ? Number(sp.versao) : undefined, atualizado: { em: c.atualizado_em, por: c.atualizado_por } }, c.id));
}
