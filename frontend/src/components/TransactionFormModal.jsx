import { useEffect, useState } from "react";
import { botao, botaoIcone, campo, rotuloMini } from "./estilos";
import { hojeParaInput, mensagemDeErro, paraInputData } from "../utils/format";

// Serve para criar (transacao = null) e para editar (transacao = objeto existente).
// onSalvar é assíncrono: se lançar erro, o modal permanece aberto e mostra a mensagem.
export default function TransactionFormModal({ transacao, onFechar, onSalvar }) {
  const editando = Boolean(transacao);

  const [type, setType] = useState(transacao?.type ?? "saida");
  const [value, setValue] = useState(transacao ? String(transacao.value) : "");
  const [category, setCategory] = useState(transacao?.category ?? "");
  const [description, setDescription] = useState(transacao?.description ?? "");
  const [date, setDate] = useState(
    transacao ? paraInputData(transacao.date) : hojeParaInput(),
  );
  const [erro, setErro] = useState("");
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") onFechar();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onFechar]);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!category.trim()) {
      setErro("Informe a categoria.");
      return;
    }

    setErro("");
    setSalvando(true);

    try {
      await onSalvar({ type, value, category, description, date });
    } catch (err) {
      setErro(mensagemDeErro(err, "Não foi possível salvar a transação."));
      setSalvando(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-10 grid place-items-center bg-[#24213d70] p-5 backdrop-blur-[3px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onFechar();
      }}
    >
      <section
        className="max-h-[calc(100vh-40px)] w-[min(100%,480px)] overflow-y-auto rounded-2xl bg-white p-[25px] shadow-[0_20px_70px_#201c3a30] max-[480px]:px-4 max-[480px]:py-5"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        aria-describedby="modal-description"
      >
        <div className="mb-[22px] flex items-start justify-between">
          <div>
            <p className={`${rotuloMini} m-0 mb-1.5`} id="modal-description">
              {editando ? "ATUALIZE OS DADOS" : "REGISTRE UMA MOVIMENTAÇÃO"}
            </p>
            <h2 id="modal-title" className="m-0 text-[21px] text-ink">
              {editando ? "Editar transação" : "Nova transação"}
            </h2>
          </div>
          <button
            type="button"
            className={botaoIcone}
            onClick={onFechar}
            aria-label="Fechar janela"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-3.5">
          <div className="grid grid-cols-2 gap-3 max-[700px]:grid-cols-1">
            <label className="grid gap-[7px] text-[10px] font-bold text-[#5e5b71]">
              Tipo
              <select className={campo} value={type} onChange={(event) => setType(event.target.value)}>
                <option value="entrada">Entrada</option>
                <option value="saida">Saída</option>
              </select>
            </label>

            <label className="grid gap-[7px] text-[10px] font-bold text-[#5e5b71]">
              Valor (R$)
              <input
                className={campo}
                autoFocus
                required
                type="number"
                min="0.01"
                step="0.01"
                inputMode="decimal"
                value={value}
                onChange={(event) => setValue(event.target.value)}
                placeholder="0,00"
              />
            </label>
          </div>

          <div className="grid grid-cols-2 gap-3 max-[700px]:grid-cols-1">
            <label className="grid gap-[7px] text-[10px] font-bold text-[#5e5b71]">
              Categoria
              <input
                className={campo}
                required
                maxLength={50}
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                placeholder="Ex.: Alimentação"
              />
            </label>

            <label className="grid gap-[7px] text-[10px] font-bold text-[#5e5b71]">
              Data
              <input
                className={campo}
                required
                type="date"
                value={date}
                onChange={(event) => setDate(event.target.value)}
              />
            </label>
          </div>

          <label className="grid gap-[7px] text-[10px] font-bold text-[#5e5b71]">
            Descrição (opcional)
            <textarea
              className={`${campo} resize-y`}
              rows="3"
              maxLength={100}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Adicione uma observação..."
            />
          </label>

          {erro && (
            <p className="m-0 rounded-lg bg-bad-soft px-[11px] py-[9px] text-[10px] font-semibold text-[#b94a51]" role="alert">
              {erro}
            </p>
          )}

          <div className="flex justify-end gap-[9px] pt-[7px] max-[480px]:flex-col-reverse [&>button]:max-[480px]:w-full [&>button]:max-[480px]:p-[13px]">
            <button
              type="button"
              className={botao.fantasma}
              onClick={onFechar}
              disabled={salvando}
            >
              Cancelar
            </button>
            <button type="submit" className={botao.primario} disabled={salvando}>
              {salvando
                ? "Salvando..."
                : editando
                  ? "Salvar alterações"
                  : "Registrar transação"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
