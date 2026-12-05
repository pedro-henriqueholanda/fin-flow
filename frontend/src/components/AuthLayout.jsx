// Moldura compartilhada das telas de login e cadastro.
export default function AuthLayout({ titulo, subtitulo, children, rodape }) {
  return (
    <main className="grid min-h-screen place-items-center bg-[radial-gradient(circle_at_15%_10%,#ebe7ff_0,transparent_45%),radial-gradient(circle_at_90%_90%,#f0edff_0,transparent_40%)] bg-surface px-4 py-6">
      <section className="w-[min(100%,420px)] rounded-[18px] border border-line bg-white px-8 pt-[34px] pb-7 shadow-[0_20px_60px_#39305d14] max-[480px]:rounded-2xl max-[480px]:px-5 max-[480px]:pt-[26px] max-[480px]:pb-[22px]">
        <div className="flex items-center gap-2.5 text-[23px] font-extrabold tracking-[-1.1px] text-[#24223a]" aria-label="Finflow">
          <span className="grid size-[34px] place-items-center rounded-[11px] bg-brand text-[22px] text-white" aria-hidden="true">✳</span>
          <span>
            fin<span className="text-[#8170e8]">flow</span>
          </span>
        </div>
        <h1 className="mt-[26px] mb-1.5 text-[26px] leading-tight tracking-[-1px] text-[#29273e] max-[480px]:text-[23px]">{titulo}</h1>
        <p className="mb-[22px] text-[13px] leading-normal text-[#8f8da0]">{subtitulo}</p>
        {children}
        <p className="mt-[22px] text-center text-[13px] text-[#8f8da0] [&_a]:font-bold [&_a]:text-brand-text [&_a]:no-underline hover:[&_a]:underline">
          {rodape}
        </p>
      </section>
    </main>
  );
}
