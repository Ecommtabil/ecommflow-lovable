import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { exigirUsuario } from '@/migration/server/auth.server';
import { departamentos, listarTarefas, titulosDisponiveis } from '@/migration/server/lib/tarefas';
import { TaskTable } from '@/migration/server/components/TaskTable';
import { FiltrosTarefas, urlAtual } from '@/migration/server/components/FiltrosTarefas';
export const metadata = { title: 'EcommFlow · Minhas tarefas' };
export default async function Minhas({ searchParams: sp }) {
    const s = await exigirUsuario();
    const [tarefas, deps, titulos] = await Promise.all([
        listarTarefas(s, { operador: s.id, departamento: parseInt(sp.dep || '') || undefined, titulo: sp.titulo, status: sp.status, busca: sp.q, atalho: sp.atalho }),
        departamentos(s),
        titulosDisponiveis(s, s.id),
    ]);
    return (_jsxs(_Fragment, { children: [_jsx("h2", { style: { margin: '0 0 14px' }, children: "Minhas tarefas" }), _jsx(FiltrosTarefas, { sp: sp, deps: deps, titulos: titulos, base: "/minhas", total: tarefas.length }), _jsx(TaskTable, { tarefas: tarefas, sessao: s, back: urlAtual('/minhas', sp), mostrarResponsavel: false })] }));
}
