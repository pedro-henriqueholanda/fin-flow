import { formatarData, formatarMoeda } from "../utils/format";
import { botaoIcone } from "./estilos";

export default function TransactionCard({ transacao, onEditar, onExcluir }) {
  const entrada = transacao.type === "entrada";

  return (
    <article
      data-testid="tx-card"
      className="flex items-center gap-[13px] rounded-[11px] border border-line bg-white px-[17px] py-4 transition hover:border-[#dcd6ff] hover:shadow-[0_5px_18px_#39305d08] max-[700px]:gap-[9px] max-[700px]:px-[11px] max-[700px]:py-[13px] max-[480px]:flex-wrap"
    >
      <span
        className={`grid size-[34px] shrink-0 place-items-center rounded-[10px] text-[15px] font-bold max-[700px]:hidden ${
          entrada ? "bg-good-soft text-[#4eae86]" : "bg-bad-soft text-[#df777b]"
        }`}
        aria-hidden="true"
      >
        {entrada ? "↙" : "↗"}
      </span>

      <div className="min-w-0 flex-1 max-[480px]:basis-3/5">
        <div className="flex flex-wrap items-center gap-[9px]">
          <h3 className="m-0 text-xs font-bold text-[#38364b]">{transacao.category}</h3>
          <span
            className={`rounded-[20px] px-[7px] py-1 text-[8px] font-bold ${
              entrada ? "bg-[#eaf7f0] text-[#4b9e78]" : "bg-bad-soft text-[#c9656b]"
            }`}
          >
            {entrada ? "Entrada" : "Saída"}
          </span>
        </div>
        <p className="mt-1.5 mb-2.5 text-[10px] leading-normal text-muted">
          {transacao.description || "Sem descrição"}
        </p>
        <div className="flex flex-wrap items-center gap-[7px] text-[9px] text-[#a09eae] max-[700px]:gap-[5px]" data-testid="tx-data">
          <span className="size-1.5 rounded-full bg-[#9585e9]" aria-hidden="true" />
          <span>◷ {formatarData(transacao.date)}</span>
        </div>
      </div>

      <strong
        data-testid="tx-valor"
        className={`ml-auto whitespace-nowrap text-[13px] font-extrabold max-[700px]:text-[11px] max-[480px]:ml-0 ${
          entrada ? "text-good" : "text-bad"
        }`}
      >
        {entrada ? "+" : "−"} {formatarMoeda(transacao.value)}
      </strong>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          className={`${botaoIcone} text-sm`}
          onClick={() => onEditar(transacao)}
          aria-label={`Editar transação: ${transacao.category}`}
          title="Editar transação"
        >
          ✎
        </button>
        <button
          type="button"
          className="border-0 bg-transparent px-1 text-[19px] text-[#c0bdcb] transition hover:text-[#d66d76]"
          onClick={() => onExcluir(transacao)}
          aria-label={`Excluir transação: ${transacao.category}`}
          title="Excluir transação"
        >
          ×
        </button>
      </div>
    </article>
  );
}
