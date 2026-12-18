import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import { ANEXOS, LIMITES, NOME_ANEXO, TRIBUTOS_ANEXO, anoVersaoVigente, validarTabela } from '@/migration/shared/simples/motor';
import { TABELA_2025 } from '@/migration/shared/simples/tabela2025';
import { fNum } from '@/migration/shared/simples/formato';
import { excluirVersaoTabela, novaVersaoTabela, restaurarTabelaPadrao, salvarTabelaSimples } from '@/migration/client/actions/simples';
import { BotaoConfirmar } from '@/migration/client/components/BotaoConfirmar';
function Num({ v, on, ro }) {
    const [t, setT] = useState(null);
    const exib = v.toLocaleString('pt-BR', { maximumFractionDigits: 4 });
    if (ro)
        return _jsx("span", { children: exib });
    return _jsx("input", { className: "sn-tinp", value: t ?? exib, onFocus: (e) => { setT(String(v).replace('.', ',')); e.target.select(); }, onChange: (e) => setT(e.target.value), onBlur: () => { const s = (t ?? '').trim(); const n = Number(s.includes(',') ? s.replace(/\./g, '').replace(',', '.') : s); if (s && Number.isFinite(n) && n >= 0)
            on(n); setT(null); }, onKeyDown: (e) => { if (e.key === 'Enter')
            e.target.blur(); } });
}
export function TabelasEditor({ tabelas, setTabelas, anoEmpresa, gestor, idCalculo, versaoInicial }) {
    const anos = Object.keys(tabelas).map(Number).sort((a, b) => a - b);
    const versoes = anos.length ? anos : [2025];
    const vigente = anoVersaoVigente(tabelas, anoEmpresa);
    const [versao, setVersao] = useState(versaoInicial && versoes.includes(versaoInicial) ? versaoInicial : vigente);
    const [anexo, setAnexo] = useState('I');
    const [msg, setMsg] = useState('');
    const t = tabelas[String(versao)] ?? TABELA_2025;
    const pend = useRef();
    useEffect(() => { if (!versoes.includes(versao))
        setVersao(vigente); }, [versoes.join(','), versao, vigente]); // eslint-disable-line
    const alterar = (f, campo, n) => {
        const nova = JSON.parse(JSON.stringify(t));
        if (campo === 'aliquota' || campo === 'deducao')
            nova[anexo][f][campo] = n;
        else
            nova[anexo][f].partilha[campo] = n;
        setTabelas({ ...tabelas, [String(versao)]: nova });
        setMsg('⏳ Salvando…');
        clearTimeout(pend.current);
        pend.current = setTimeout(async () => { const r = await salvarTabelaSimples(versao, nova); setMsg(r.ok ? '✔ Salvo' : `⚠ ${r.erro}`); }, 600);
    };
    const avisos = validarTabela(t);
    const back = `/ferramentas/simples-nacional/${idCalculo}?aba=tabelas&versao=${versao}`;
    const trib = TRIBUTOS_ANEXO[anexo];
    return (_jsxs("div", { className: "sn-card", children: [_jsxs("div", { style: { display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap', alignItems: 'center', marginBottom: 10 }, children: [_jsx("h3", { style: { margin: 0 }, children: "Tabelas do Simples Nacional" }), _jsxs("div", { className: "sn-acoes", children: [_jsx("span", { className: "sn-salvo", children: msg }), _jsx("select", { className: "sn-sel", value: versao, onChange: (e) => setVersao(Number(e.target.value)), children: versoes.map((a) => _jsxs("option", { value: a, children: ["Vers\u00E3o ", a] }, a)) }), gestor && _jsxs(_Fragment, { children: [_jsxs("form", { action: novaVersaoTabela, children: [_jsx("input", { type: "hidden", name: "ano_empresa", value: anoEmpresa }), _jsx("input", { type: "hidden", name: "origem", value: versao }), _jsx("input", { type: "hidden", name: "back", value: back }), _jsx("button", { className: "sn-btn", children: "\u29C9 Nova vers\u00E3o" })] }), _jsxs("form", { action: restaurarTabelaPadrao, children: [_jsx("input", { type: "hidden", name: "versao", value: versao }), _jsx("input", { type: "hidden", name: "back", value: back }), _jsx(BotaoConfirmar, { className: "sn-btn", mensagem: `Sobrescrever a versão ${versao} com os valores da LC 123/2006?`, children: "\u21BA Restaurar LC 123" })] }), anos.length > 1 && _jsxs("form", { action: excluirVersaoTabela, children: [_jsx("input", { type: "hidden", name: "versao", value: versao }), _jsx("input", { type: "hidden", name: "back", value: back }), _jsx(BotaoConfirmar, { className: "sn-btn", mensagem: `Excluir a versão ${versao} das tabelas? As empresas passam a usar a versão vigente mais próxima.`, children: "\uD83D\uDDD1 Excluir vers\u00E3o" })] })] })] })] }), _jsxs("p", { style: { color: '#475569', margin: '0 0 12px' }, children: ["Cada vers\u00E3o vale a partir do seu ano. Esta empresa (ano ", anoEmpresa, ") usa a ", _jsxs("b", { style: { color: '#0f2944' }, children: ["vers\u00E3o ", vigente] }), ". ", gestor
                        ? 'As alterações são salvas na hora e recalculam todas as empresas que usam a versão.'
                        : 'Somente gestores podem alterar as tabelas.'] }), _jsx("div", { className: "sn-tabs min", children: ANEXOS.map((a) => _jsxs("button", { className: anexo === a ? 'on' : '', onClick: () => setAnexo(a), children: ["Anexo ", a, " \u2013 ", NOME_ANEXO[a]] }, a)) }), _jsx("div", { style: { overflowX: 'auto' }, children: _jsxs("table", { className: "sn-tbl", children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Faixa" }), _jsx("th", { className: "sep", children: _jsx("u", { title: "Limite da faixa (fixo por lei)", children: "RBT12 at\u00E9" }) }), _jsx("th", { children: _jsx("u", { title: "Al\u00EDquota nominal", children: "Al\u00EDquota (%)" }) }), _jsx("th", { children: _jsx("u", { title: "Parcela a deduzir", children: "Dedu\u00E7\u00E3o (R$)" }) }), trib.map((x) => _jsx("th", { children: _jsxs("u", { title: `Partilha do ${x}`, children: [x, " (%)"] }) }, x)), _jsx("th", { children: _jsx("u", { title: "Soma da partilha (deve ser 100%)", children: "Soma" }) })] }) }), _jsx("tbody", { children: t[anexo].map((f, i) => {
                                const soma = trib.reduce((s, x) => s + (f.partilha[x] ?? 0), 0);
                                return (_jsxs("tr", { children: [_jsx("td", { className: "mes", children: i + 1 }), _jsx("td", { className: "sep", style: { color: '#64748b' }, children: fNum(LIMITES[i]) }), _jsx("td", { children: _jsx(Num, { v: f.aliquota, on: (n) => alterar(i, 'aliquota', n), ro: !gestor }) }), _jsx("td", { children: _jsx(Num, { v: f.deducao, on: (n) => alterar(i, 'deducao', n), ro: !gestor }) }), trib.map((x) => _jsxs("td", { children: [_jsx(Num, { v: f.partilha[x] ?? 0, on: (n) => alterar(i, x, n), ro: !gestor }), x === 'ISS' && i === 4 ? ' *' : ''] }, x)), _jsxs("td", { style: { color: Math.abs(soma - 100) <= 0.005 ? '#2f7a46' : '#b42318', fontWeight: 600 }, children: [soma.toLocaleString('pt-BR', { maximumFractionDigits: 2 }), "%"] })] }, i));
                            }) })] }) }), avisos.map((a) => _jsxs("div", { className: "sn-info", style: { color: '#9a6700' }, children: ["\u26A0 ", a] }, a)), _jsxs("p", { className: "sn-desc", style: { marginBottom: 0 }, children: [(anexo === 'III' || anexo === 'IV' || anexo === 'V') && _jsxs(_Fragment, { children: ["(*) Teto do ISS de 5% efetivo: o excedente vai, de forma proporcional, para os tributos federais da mesma faixa.", _jsx("br", {})] }), "Na faixa 6, o ", anexo === 'I' || anexo === 'II' ? 'ICMS' : 'ISS', " \u00E9 recolhido fora do DAS.", anexo === 'IV' && _jsxs(_Fragment, { children: [_jsx("br", {}), "No Anexo IV a CPP n\u00E3o est\u00E1 no DAS (GPS/DCTFWeb)."] })] })] }));
}
