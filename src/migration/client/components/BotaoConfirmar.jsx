import { jsx as _jsx } from "react/jsx-runtime";
/** Botão de envio que pede confirmação antes (ex.: exclusões). */
export function BotaoConfirmar({ mensagem, children, className = 'btn sm gh', title }) {
    return (_jsx("button", { className: className, title: title, onClick: (e) => { if (!window.confirm(mensagem))
            e.preventDefault(); }, children: children }));
}
