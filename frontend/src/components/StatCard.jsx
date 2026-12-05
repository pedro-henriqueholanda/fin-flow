const tons = {
  purple: "bg-[#f0edff] text-[#7866dc]",
  orange: "bg-warn-soft text-[#e6a04d]",
  green: "bg-good-soft text-[#4eae86]",
  red: "bg-bad-soft text-[#df777b]",
};

export default function StatCard({ label, value, detail, icon, tone }) {
  return (
    <article
      data-testid="stat-card"
      className="min-w-0 overflow-hidden rounded-xl border border-line bg-white px-[18px] py-[17px] shadow-[0_3px_12px_#29273e05] max-[700px]:p-[13px]"
    >
      <div className="flex items-center justify-between text-[10px] font-semibold text-[#8f8da0] max-[700px]:text-[9px]">
        <span data-testid="stat-label">{label}</span>
        <span className={`grid size-[29px] place-items-center rounded-[9px] text-sm ${tons[tone]}`}>{icon}</span>
      </div>
      <strong
        data-testid="stat-value"
        className="mt-[11px] mb-1 block whitespace-nowrap text-[27px] tracking-[-1px] text-ink max-[700px]:text-[23px] max-[480px]:text-[clamp(16px,5.4vw,22px)] max-[480px]:tracking-[-.5px]"
      >
        {value}
      </strong>
      <small className="text-[9px] text-[#aaa8b7] max-[390px]:text-[8px]">{detail}</small>
    </article>
  );
}
