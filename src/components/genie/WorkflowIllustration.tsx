/** Line drawing of Genie's repair loop: fault ticket, estimate check, and verified repair badge. */
export default function WorkflowIllustration({
  className,
}: {
  className?: string;
}) {
  const steps = [
    { x: 24, label: "01", progress: 100 },
    { x: 184, label: "02", progress: 72 },
    { x: 344, label: "03", progress: 38 },
  ];

  return (
    <svg
      viewBox="0 0 520 400"
      fill="none"
      stroke="#E1EE04"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <g transform="rotate(-6 260 200)">
        {/* Top status strip */}
        <rect x={24} y={56} width={336} height={42} rx={21} />
        <circle cx={52} cy={77} r={7} />
        <path d="M74 77h108" />
        <rect x={264} y={67} width={80} height={20} rx={10} opacity={0.65} />

        {/* Three stage cards: Report, Estimate & Approve, Verify */}
        {steps.map(({ x, progress }) => (
          <g key={x}>
            <rect x={x} y={122} width={142} height={218} rx={14} />
            <rect
              x={x + 12}
              y={134}
              width={118}
              height={92}
              rx={8}
              opacity={0.55}
            />
            <path d={`M${x + 14} 246h86M${x + 14} 262h58`} />
            <path d={`M${x + 14} 284h114`} opacity={0.3} strokeWidth={5} />
            <path d={`M${x + 14} 284h${progress}`} strokeWidth={5} />
            <rect x={x + 14} y={302} width={114} height={24} rx={12} />
          </g>
        ))}

        {/* Card 1 icon: Fault wrench */}
        <path d="M84 198l26-26a11 11 0 0 0 12-12l-7 7-5-5 7-7a11 11 0 0 0-12 12l-26 26a5 5 0 0 0 5 5z" />

        {/* Card 2 icon: Receipt & kobo estimate lines */}
        <path d="M234 150h42v58l-7-5-7 5-7-5-7 5-7-5-7 5v-58z" />
        <path d="M244 166h22M244 178h22M244 190h14" />

        {/* Card 3 icon: Verified shield + check */}
        <path d="M415 150l26 10v18c0 16-11 26-26 32-15-6-26-16-26-32v-18l26-10z" />
        <path d="M405 180l7 7 14-15" />

        {/* Top-right loop emblem with glowing "i" pillar */}
        <circle cx={438} cy={62} r={42} />
        <circle cx={438} cy={62} r={33} opacity={0.5} />
        <rect x={432} y={40} width={12} height={10} rx={2} />
        <rect x={432} y={55} width={12} height={28} rx={2} />
      </g>
    </svg>
  );
}
