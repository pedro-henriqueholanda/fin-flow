import { Link } from "react-router-dom";

const filtros = [
  { id: "todas", label: "Todas as transações", icon: "▦" },
  { id: "entradas", label: "Entradas", icon: "↙" },
  { id: "saidas", label: "Saídas", icon: "↗" },
];

const rotulo = "mx-[9px] text-[10px] font-extrabold tracking-[1.25px] text-[#6a687d] max-[700px]:hidden";

export default function Sidebar({ filtro, onFiltrar, contagens }) {
  return (
    <aside
      className="flex w-[252px] shrink-0 flex-col border-r border-line-strong bg-white px-[18px] pt-7 pb-5 max-[700px]:w-[62px] max-[700px]:px-2 max-[700px]:pt-[22px]"
      aria-label="Navegação do Finflow"
    >
      {/* Link do React Router: navega sem recarregar a página (mantém o estado) */}
      <Link
        to="/dashboard"
        className="flex items-center gap-2.5 px-[9px] text-[23px] font-extrabold tracking-[-1.1px] text-[#24223a] no-underline max-[700px]:justify-center max-[700px]:px-0"
        aria-label="Finflow - início"
      >
        <span className="grid size-[34px] place-items-center rounded-[11px] bg-brand text-[22px] text-white" aria-hidden="true">✳</span>
        <span className="max-[700px]:hidden">
          fin<span className="text-[#8170e8]">flow</span>
        </span>
      </Link>

      <div className={`${rotulo} mt-[43px] mb-3`}>ESPAÇO DE TRABALHO</div>
      <div className="flex w-full items-center gap-2.5 rounded-[11px] border border-[#ededf3] bg-white p-2.5 text-left text-[#343249] max-[700px]:hidden">
        <span className="grid size-[34px] place-items-center rounded-[9px] bg-[#eeeaff] font-extrabold text-[#7664db]" aria-hidden="true">P</span>
        <span>
          <strong className="block text-xs">Minhas finanças</strong>
          <small className="mt-[3px] block text-[10px] text-[#6a687d]">Pessoal</small>
        </span>
        <span className="ml-auto text-[#6a687d]" aria-hidden="true">⌄</span>
      </div>

      <div className={`${rotulo} mt-9 mb-3`}>MENU PRINCIPAL</div>
      <nav className="grid gap-[5px] max-[700px]:mt-10" aria-label="Filtros de transações">
        {filtros.map((item) => {
          const ativo = filtro === item.id;
          return (
            <button
              type="button"
              key={item.id}
              className={`flex items-center gap-3 rounded-[9px] px-3 py-[11px] text-left text-xs transition max-[700px]:justify-center max-[700px]:px-1 max-[700px]:py-3 ${
                ativo
                  ? "bg-[#f0edff] font-bold text-[#5b4ac2]"
                  : "bg-transparent text-[#5f5d74] hover:bg-[#f7f5ff] hover:text-[#6958d0]"
              }`}
              onClick={() => onFiltrar(item.id)}
              aria-label={`${item.label} (${contagens[item.id]})`}
              aria-current={ativo ? "page" : undefined}
            >
              <span className="w-[18px] text-center text-base max-[700px]:text-lg" aria-hidden="true">{item.icon}</span>
              <span className="max-[700px]:hidden">{item.label}</span>
              <small className="ml-auto rounded-[20px] bg-white px-[7px] py-0.5 text-[#8170df] max-[700px]:hidden">
                {contagens[item.id]}
              </small>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto max-[700px]:hidden">
        <div className="rounded-xl border border-[#efebff] bg-gradient-to-br from-[#f5f2ff] to-[#faf9ff] p-4">
          <span className="text-[19px] text-[#8875e7]" aria-hidden="true">✦</span>
          <strong className="mt-2 mb-[5px] block text-xs text-[#403a69]">Cada real conta.</strong>
          <p className="m-0 text-[10px] leading-[1.6] text-[#6a687d]">
            Registrar entradas e saídas é o primeiro passo para decidir melhor.
          </p>
        </div>
        <div className="mx-[5px] mt-[22px] text-[9px] font-extrabold tracking-[1px] text-[#6a687d]">
          FINFLOW <span className="px-[5px] text-[#8a79e8]">•</span> V1.0
        </div>
      </div>
    </aside>
  );
}
