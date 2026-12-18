import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { exigirFinanceiro } from '@/migration/server/auth.server';
import { listarTarefas } from '@/migration/server/lib/tarefas';
import { TaskTable } from '@/migration/server/components/TaskTable';
import { FiltrosTarefas, urlAtual } from '@/migration/server/components/FiltrosTarefas';
export const metadata = { title: 'EcommFlow · Tarefas financeiras' };
export default async function TarefasFin({ searchParams: sp }) {
    const s = await exigirFinanceiro();
    const tarefas = await listarTarefas(s, { financeiro: true, titulo: sp.titulo, status: sp.status, busca: sp.q });
    return (_jsxs(_Fragment, { children: [_jsx(FiltrosTarefas, { sp: sp, titulos: [{ titulo: 'GERAR BOLETOS', abertas: 0 }, { titulo: 'ENVIAR BOLETOS', abertas: 0 }].map((t) => ({ ...t, abertas: tarefas.filter((x) => x.titulo === t.titulo).length })), base: "/financeiro/tarefas", total: tarefas.length }), _jsx(TaskTable, { tarefas: tarefas, sessao: s, back: urlAtual('/financeiro/tarefas', sp) })] }));
}
