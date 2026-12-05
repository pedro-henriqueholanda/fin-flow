import { useEffect, useRef } from "react";
import { botao } from "./estilos";

// Diálogo de confirmação acessível (substitui window.confirm).
export default function ConfirmDialog({
  titulo,
  mensagem,
  textoConfirmar = "Confirmar",
  perigo = false,
  ocupado = false,
  onConfirmar,
  onCancelar,
}) {
  const cancelarRef = useRef(null);

  useEffect(() => {
    cancelarRef.current?.focus();
  }, []);

  useEffect(() => {
    function aoTeclar(event) {
      if (event.key === "Escape" && !ocupado) onCancelar();
    }
    window.addEventListener("keydown", aoTeclar);
    return () => window.removeEventListener("keydown", aoTeclar);
  }, [onCancelar, ocupado]);

  return (
    <div
      className="fixed inset-0 z-10 grid place-items-center bg-[#24213d70] p-5 backdrop-blur-[3px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !ocupado) onCancelar();
      }}
    >
      <section
        className="w-[min(100%,400px)] rounded-2xl bg-white p-[25px] shadow-[0_20px_70px_#201c3a30] max-[480px]:px-4 max-[480px]:py-5"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        aria-describedby="confirm-message"
      >
        <h2 id="confirm-title" className="m-0 mb-2 text-[19px] text-ink">{titulo}</h2>
        <p id="confirm-message" className="m-0 mb-[18px] text-[13px] leading-[1.55] text-[#77758b]">{mensagem}</p>
        <div className="flex justify-end gap-[9px] pt-[7px] max-[480px]:flex-col-reverse [&>button]:max-[480px]:w-full [&>button]:max-[480px]:p-[13px]">
          <button
            ref={cancelarRef}
            type="button"
            className={botao.fantasma}
            onClick={onCancelar}
            disabled={ocupado}
          >
            Cancelar
          </button>
          <button
            type="button"
            className={perigo ? botao.perigo : botao.primario}
            onClick={onConfirmar}
            disabled={ocupado}
          >
            {ocupado ? "Aguarde..." : textoConfirmar}
          </button>
        </div>
      </section>
    </div>
  );
}
