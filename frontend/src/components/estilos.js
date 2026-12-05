// Classes Tailwind compartilhadas entre componentes (botões e campos).
const base =
  "inline-flex items-center justify-center gap-2 rounded-lg px-[15px] py-[11px] text-[11px] font-bold transition disabled:cursor-not-allowed disabled:opacity-60";

export const botao = {
  primario: `${base} bg-brand text-white shadow-[0_4px_10px_#7968df25] hover:bg-brand-dark enabled:hover:-translate-y-px`,
  fantasma: `${base} bg-[#f4f3f8] text-[#77758b] hover:bg-[#ebe9f3]`,
  perigo: `${base} bg-bad text-white shadow-[0_4px_10px_#d4565d25] hover:bg-[#bf464d]`,
};

export const botaoIcone =
  "grid size-8 place-items-center rounded-lg border border-line bg-white text-lg text-[#8d8a9f] transition hover:border-[#dcd6ff] hover:text-brand-text";

export const rotuloMini =
  "text-[10px] font-extrabold tracking-[1.25px] text-[#9998aa]";

export const campo =
  "w-full rounded-lg border border-[#e8e6ef] bg-white px-[11px] py-2.5 text-[11px] text-[#39364c] outline-none transition placeholder:text-[#b5b3c2] focus:border-[#9688e9] focus:shadow-[0_0_0_3px_#8b7be91c]";
