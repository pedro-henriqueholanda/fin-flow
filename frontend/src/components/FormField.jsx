import { useId } from "react";

// Campo de formulário com rótulo e mensagem de erro ligados por acessibilidade.
export default function FormField({ label, erro, ...inputProps }) {
  const id = useId();
  const erroId = `${id}-erro`;
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-xs font-bold text-[#5e5b71]">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(erro)}
        aria-describedby={erro ? erroId : undefined}
        className={`w-full rounded-[10px] border px-[13px] py-3 text-sm text-[#39364c] outline-none transition placeholder:text-[#b5b3c2] ${
          erro
            ? "border-[#e58a90] bg-[#fffafa] focus:shadow-[0_0_0_3px_#e58a9024]"
            : "border-[#e3e1ec] bg-white focus:border-[#9688e9] focus:shadow-[0_0_0_3px_#8b7be91c]"
        }`}
        {...inputProps}
      />
      {erro && (
        <p className="m-0 text-xs font-semibold text-[#b94a51]" id={erroId} data-testid="erro-campo">
          {erro}
        </p>
      )}
    </div>
  );
}
