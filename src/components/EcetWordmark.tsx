const sizes = {
  sm: { word: 'text-[20px]', tag: 'text-[7px]' },
  md: { word: 'text-[26px]', tag: 'text-[9px]' },
  lg: { word: 'text-[40px]', tag: 'text-[12px]' },
} as const;

export default function EcetWordmark({
  size = 'md',
  light = false,
  className = '',
}: {
  size?: keyof typeof sizes;
  light?: boolean;
  className?: string;
}) {
  const scale = sizes[size];
  return (
    <span
      aria-label="ECET, Bureau d’études"
      role="img"
      className={`inline-flex flex-col ${light ? 'text-cream' : 'text-heading'} ${className}`}
    >
      <span
        className={`font-serif ${scale.word} leading-none tracking-[0.14em] whitespace-nowrap`}
      >
        E
        <span className="bg-gradient-to-b from-[#12b3a2] to-[#7cc242] bg-clip-text text-transparent">
          C
        </span>
        ET
      </span>
      <span className={`mt-1 block h-px w-full ${light ? 'bg-cream/55' : 'bg-heading/35'}`} />
      <span
        className={`mt-1 block whitespace-nowrap font-serif ${scale.tag} leading-none tracking-[0.08em] opacity-75`}
      >
        Bureau d’études
      </span>
    </span>
  );
}
