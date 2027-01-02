/** Line drawing of the Stockwise catalogue: a search bar, three products and the naira coin. */
export default function ShelfIllustration({
  className,
}: {
  className?: string;
}) {
  const cards = [
    { x: 20, stock: 92 },
    { x: 180, stock: 56 },
    { x: 340, stock: 14 },
  ];
  return (
    <svg
      viewBox="0 0 520 400"
      fill="none"
      stroke="#b7e737"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <g transform="rotate(-7 260 200)">
        <rect x={20} y={62} width={340} height={42} rx={21} />
        <circle cx={46} cy={82} r={7} />
        <path d="m51 87 6 6M74 83h112" />

        {cards.map(({ x, stock }) => (
          <g key={x}>
            <rect x={x} y={126} width={142} height={218} rx={14} />
            <rect
              x={x + 12}
              y={138}
              width={118}
              height={92}
              rx={8}
              opacity={0.55}
            />
            <path d={`M${x + 14} 250h84M${x + 14} 266h52`} />
            <path d={`M${x + 14} 288h114`} opacity={0.3} strokeWidth={5} />
            <path d={`M${x + 14} 288h${stock}`} strokeWidth={5} />
            <rect x={x + 14} y={306} width={114} height={24} rx={12} />
          </g>
        ))}

        {/* Bottle, tin and rice sack */}
        <path d="M84 152h14v14c0 6 9 9 9 19v33H75v-33c0-10 9-13 9-19zM75 192h32" />
        <path d="M229 164v46c0 5 10 9 22 9s22-4 22-9v-46" />
        <ellipse cx={251} cy={164} rx={22} ry={8} />
        <path d="M229 180c0 5 10 9 22 9s22-4 22-9" />
        <path d="M394 158h34l-5 11c10 12 13 26 10 49h-44c-3-23 0-37 10-49zM399 169h24M402 196h18" />

        <circle cx={436} cy={64} r={42} />
        <circle cx={436} cy={64} r={34} opacity={0.55} />
        <path d="M426 80V48l20 32V48M420 60h32M420 68h32" />
      </g>
    </svg>
  );
}
