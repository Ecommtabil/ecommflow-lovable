import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { exigirGestor } from '@/migration/server/auth.server';
import { Importar } from '@/migration/server/islands/app_(app)_cadastros_importar_Importar';
export const metadata = { title: 'EcommFlow · Importar empresas' };
export default async function Page() {
    await exigirGestor();
    return (_jsxs(_Fragment, { children: [_jsx("h2", { style: { margin: '0 0 14px' }, children: "Importar empresas por planilha" }), _jsx(Importar, {})] }));
}
