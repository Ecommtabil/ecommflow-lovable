import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { exigirGestor } from '@/migration/server/auth.server';
import { departamentos, listarTarefas, pessoas, titulosDisponiveis } from '@/migration/server/lib/tarefas';
import { TaskTable } from '@/migration/server/components/TaskTable';
import { FiltrosTarefas, urlAtual } from '@/migration/server/components/FiltrosTarefas';
export const metadata = { title: 'EcommFlow · Todas as tarefas' };
export default async function Todas({ searchParams: sp }) {
    const s = await exigirGestor();
    const [tarefas, deps, titulos, ops] = await Promise.all([
        listarTarefas(s, { operador: parseInt(sp.operador || '') || undefined, departamento: parseInt(sp.dep || '') || undefined, titulo: sp.titulo, status: sp.status, busca: sp.q, atalho: sp.atalho }),
        departamentos(s),
        titulosDisponiveis(s),
        pessoas(s),
    ]);
    return (_jsxs(_Fragment, { children: [_jsx("h2", { style: { margin: '0 0 14px' }, children: "Todas as tarefas" }), _jsx(FiltrosTarefas, { sp: sp, deps: deps, titulos: titulos, operadores: ops, base: "/tarefas", total: tarefas.length }), _jsx(TaskTable, { tarefas: tarefas, sessao: s, back: urlAtual('/tarefas', sp) })] }));
}
