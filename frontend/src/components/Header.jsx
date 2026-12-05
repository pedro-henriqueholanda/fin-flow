import { botao, botaoIcone } from "./estilos";

export default function Header({
  busca,
  onBuscar,
  onNovaTransacao,
  onSair,
  modoDemonstracao,
}) {
  return (
    <header className="flex h-[86px] items-center justify-between gap-5 border-b border-line-strong max-[700px]:h-[70px] max-[480px]:gap-2.5">
      <label className="flex w-[min(360px,42%)] items-center gap-2.5 rounded-[9px] border border-[#eae9f0] bg-white px-[13px] py-2.5 text-[#a09eaf] max-[700px]:w-[45%] max-[480px]:w-full">
        <span className="text-[22px]" aria-hidden="true">⌕</span>
        <input
          type="search"
          value={busca}
          onChange={(event) => onBuscar(event.target.value)}
          placeholder="Buscar transações..."
          aria-label="Buscar transações por categoria ou descrição"
          className="w-full min-w-0 border-0 bg-transparent text-xs text-[#37354a] outline-0"
        />
      </label>

      <div className="flex items-center gap-5 max-[700px]:gap-2.5">
        {modoDemonstracao && (
          <span
            className="rounded-[20px] bg-warn-soft px-[9px] py-[5px] text-[9px] font-extrabold tracking-[.5px] text-warn max-[700px]:hidden"
            title="Dados simulados, sem conexão com a API"
          >
            MODO DEMONSTRAÇÃO
          </span>
        )}

        <button
          type="button"
          className={`${botao.primario} max-[700px]:p-2.5`}
          onClick={onNovaTransacao}
          aria-label="Nova transação"
        >
          <span className="max-[700px]:text-base" aria-hidden="true">＋</span>
          <span className="max-[700px]:hidden">Nova transação</span>
        </button>

        <div className="flex items-center gap-[9px] max-[480px]:hidden" aria-label="Usuário conectado">
          <div className="grid size-[34px] place-items-center rounded-full bg-[#e8e3ff] text-[10px] font-extrabold text-[#6958c8]" aria-hidden="true">EU</div>
          <div className="max-[700px]:hidden">
            <strong className="block text-[11px] text-[#38364a]">Minha conta</strong>
            <small className="mt-[3px] block text-[9px] text-[#aaa8b6]">Sessão ativa</small>
          </div>
        </div>

        <button
          type="button"
          className={botaoIcone}
          onClick={onSair}
          title="Sair da conta"
          aria-label="Sair da conta"
        >
          ↗
        </button>
      </div>
    </header>
  );
}
