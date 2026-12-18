import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
function mascara(x) {
    const d = x.replace(/\D/g, '').slice(0, 14);
    if (d.length <= 11)
        return d.replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    return d.replace(/^(\d{2})(\d)/, '$1.$2').replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3').replace(/\.(\d{3})(\d)/, '.$1/$2').replace(/(\d{4})(\d)/, '$1-$2');
}
export function CobrancaCampos({ nova, clientes, tipoInicial, hoje }) {
    const [cli, setCli] = useState('');
    const [tipo, setTipo] = useState(tipoInicial);
    const [doc, setDoc] = useState('');
    // Mostra/oculta os campos de dias do tipo mensal (renderizados no servidor)
    useEffect(() => {
        document.querySelectorAll('[data-tipo="mensal"]').forEach((e) => (e.style.display = tipo === 'mensal' ? '' : 'none'));
    }, [tipo]);
    if (!nova)
        return _jsx("input", { type: "hidden", name: "tipo", value: tipoInicial });
    return (_jsxs(_Fragment, { children: [_jsx("label", { children: "Cliente *" }), _jsxs("select", { name: "cliente", required: true, value: cli, onChange: (e) => setCli(e.target.value), children: [_jsx("option", { value: "", disabled: true, children: "Selecione a empresa\u2026" }), _jsx("option", { value: "novo", children: "\u2795 Cadastrar nova empresa" }), clientes.map((c) => _jsxs("option", { value: c.id, children: [c.razao_social, " \u00B7 ", c.cnpj] }, c.id))] }), cli === 'novo' && (_jsxs("div", { style: { border: '1px dashed var(--bd)', borderRadius: 10, padding: '4px 12px 12px', marginTop: 8, background: '#f8fafc' }, children: [_jsx("label", { children: "Raz\u00E3o social / Nome *" }), _jsx("input", { name: "novo_nome", required: true }), _jsxs("div", { className: "row", children: [_jsxs("div", { children: [_jsx("label", { children: "CNPJ ou CPF *" }), _jsx("input", { name: "novo_doc", required: true, value: doc, onChange: (e) => setDoc(mascara(e.target.value)), placeholder: "00.000.000/0000-00 ou 000.000.000-00" })] }), _jsxs("div", { children: [_jsx("label", { children: "Regime" }), _jsx("select", { name: "novo_regime", defaultValue: "Simples Nacional", children: ['Simples Nacional', 'MEI', 'Lucro Presumido', 'Lucro Real'].map((r) => _jsx("option", { children: r }, r)) })] })] }), _jsx("label", { children: "Contato para envio do boleto" }), _jsx("input", { name: "novo_contato", placeholder: "E-mail ou WhatsApp" })] })), _jsx("input", { type: "hidden", name: "tipo", value: tipo }), _jsx("label", { children: "Tipo de cobran\u00E7a" }), _jsxs("div", { className: "seg", children: [_jsx("button", { type: "button", className: tipo === 'mensal' ? 'on' : '', onClick: () => setTipo('mensal'), children: "\uD83D\uDD01 Mensal (recorrente)" }), _jsx("button", { type: "button", className: tipo === 'avulso' ? 'on' : '', onClick: () => setTipo('avulso'), children: "1\uFE0F\u20E3 Avulso (boleto \u00FAnico)" })] }), tipo === 'avulso' && (_jsxs("div", { className: "row", children: [_jsxs("div", { children: [_jsx("label", { children: "Vencimento do boleto *" }), _jsx("input", { type: "date", name: "data_vencimento", required: true })] }), _jsxs("div", { children: [_jsx("label", { children: "Gerar e enviar at\u00E9" }), _jsx("input", { type: "date", name: "data_gerar", defaultValue: hoje })] })] }))] }));
}
