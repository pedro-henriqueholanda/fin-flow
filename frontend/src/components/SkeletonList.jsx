const bloco = "animate-pulse rounded-lg bg-[#efeef5] motion-reduce:animate-none";

// Cartões "fantasma" exibidos enquanto a lista carrega.
export default function SkeletonList({ quantidade = 3 }) {
  return (
    <div className="grid gap-2.5" role="status" aria-label="Carregando transações">
      {Array.from({ length: quantidade }, (_, i) => (
        <div
          key={i}
          aria-hidden="true"
          className="flex items-center gap-[13px] rounded-[11px] border border-line bg-white px-[17px] py-4"
        >
          <span className={`${bloco} size-[34px] shrink-0 rounded-[10px]`} />
          <div className="grid flex-1 gap-[9px]">
            <span className={`${bloco} h-[11px] w-3/5`} />
            <span className={`${bloco} h-[11px] w-[35%]`} />
          </div>
          <span className={`${bloco} h-[11px] w-16`} />
        </div>
      ))}
    </div>
  );
}
