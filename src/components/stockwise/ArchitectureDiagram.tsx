interface NodeProps {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  detail: string;
  primary?: boolean;
}

function Node({ x, y, w, h, title, detail, primary }: NodeProps) {
  const cx = x + w / 2;
  const cy = y + h / 2;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={8}
        fill="#121211"
        stroke={primary ? "#b7e737" : "#4a4a47"}
        strokeWidth={primary ? 1.5 : 1}
      />
      <text
        x={cx}
        y={cy - 5}
        textAnchor="middle"
        fontSize={14}
        fontWeight={600}
        fill={primary ? "#b7e737" : "#ffffff"}
      >
        {title}
      </text>
      <text
        x={cx}
        y={cy + 14}
        textAnchor="middle"
        fontSize={11}
        className="font-mono"
        fill="#b4b4b0"
      >
        {detail}
      </text>
    </g>
  );
}

interface ArrowProps {
  from: [number, number];
  to: [number, number];
  marker: string;
  label?: string;
  labelAt?: [number, number];
  labelAnchor?: "start" | "middle";
}

function Arrow({
  from,
  to,
  marker,
  label,
  labelAt,
  labelAnchor = "middle",
}: ArrowProps) {
  return (
    <g>
      <line
        x1={from[0]}
        y1={from[1]}
        x2={to[0]}
        y2={to[1]}
        stroke="#8c8c8a"
        markerStart={`url(#${marker})`}
        markerEnd={`url(#${marker})`}
      />
      {label && labelAt && (
        <text
          x={labelAt[0]}
          y={labelAt[1]}
          textAnchor={labelAnchor}
          fontSize={11}
          className="font-mono"
          fill="#b4b4b0"
        >
          {label}
        </text>
      )}
    </g>
  );
}

function ArrowHead({ id }: { id: string }) {
  return (
    <defs>
      <marker
        id={id}
        viewBox="0 0 8 8"
        refX={7}
        refY={4}
        markerWidth={7}
        markerHeight={7}
        orient="auto-start-reverse"
      >
        <path d="M0 0.5 8 4 0 7.5z" fill="#8c8c8a" />
      </marker>
    </defs>
  );
}

const description =
  "In the browser, the shop pages, the till and the customer portal all talk to one API layer built with RTK Query and Axios. It keeps a query cache and reads the session from tab storage. The API layer exchanges JSON with a Spring Boot API, which stores stock and the credit ledger in PostgreSQL.";

export default function ArchitectureDiagram() {
  return (
    <>
      <svg
        viewBox="0 0 720 372"
        role="img"
        aria-label={description}
        className="hidden w-full sm:block"
      >
        <ArrowHead id="sw-arrow-wide" />
        <rect
          x={1}
          y={1}
          width={718}
          height={270}
          rx={12}
          fill="none"
          stroke="#4a4a47"
          strokeDasharray="4 5"
        />
        <text x={24} y={256} fontSize={12} fill="#b4b4b0">
          Browser
        </text>

        <Node
          x={24}
          y={24}
          w={176}
          h={54}
          title="Shop pages"
          detail="products · customers"
        />
        <Node
          x={24}
          y={98}
          w={176}
          h={54}
          title="Till"
          detail="cart · payment"
        />
        <Node
          x={24}
          y={172}
          w={176}
          h={54}
          title="Customer portal"
          detail="balance · pre-order"
        />
        <Node
          x={300}
          y={24}
          w={150}
          h={202}
          title="API layer"
          detail="RTK Query + Axios"
          primary
        />
        <Node
          x={540}
          y={48}
          w={156}
          h={54}
          title="Query cache"
          detail="products · sales"
        />
        <Node
          x={540}
          y={148}
          w={156}
          h={54}
          title="Tab storage"
          detail="session · drafts"
        />

        <Arrow
          marker="sw-arrow-wide"
          from={[204, 51]}
          to={[296, 51]}
          label="lists, edits"
          labelAt={[250, 43]}
        />
        <Arrow
          marker="sw-arrow-wide"
          from={[204, 125]}
          to={[296, 125]}
          label="sale + key"
          labelAt={[250, 117]}
        />
        <Arrow
          marker="sw-arrow-wide"
          from={[204, 199]}
          to={[296, 199]}
          label="link token"
          labelAt={[250, 191]}
        />
        <Arrow
          marker="sw-arrow-wide"
          from={[454, 75]}
          to={[536, 75]}
          label="results"
          labelAt={[495, 67]}
        />
        <Arrow
          marker="sw-arrow-wide"
          from={[454, 175]}
          to={[536, 175]}
          label="login"
          labelAt={[495, 167]}
        />
        <Arrow
          marker="sw-arrow-wide"
          from={[375, 230]}
          to={[375, 308]}
          label="JSON"
          labelAt={[385, 294]}
          labelAnchor="start"
        />

        <Node
          x={280}
          y={312}
          w={190}
          h={56}
          title="Spring Boot API"
          detail="rules · roles"
        />
        <Node
          x={540}
          y={312}
          w={156}
          h={56}
          title="PostgreSQL"
          detail="stock · ledger"
        />
        <Arrow
          marker="sw-arrow-wide"
          from={[474, 340]}
          to={[536, 340]}
          label="SQL"
          labelAt={[505, 332]}
        />
      </svg>

      <svg
        viewBox="0 0 330 566"
        role="img"
        aria-label={description}
        className="mx-auto w-full max-w-sm sm:hidden"
      >
        <ArrowHead id="sw-arrow-tall" />
        <rect
          x={1}
          y={1}
          width={328}
          height={392}
          rx={12}
          fill="none"
          stroke="#4a4a47"
          strokeDasharray="4 5"
        />
        <text x={16} y={382} fontSize={12} fill="#b4b4b0">
          Browser
        </text>
        <Node
          x={16}
          y={16}
          w={298}
          h={50}
          title="Shop pages"
          detail="products · customers"
        />
        <Node
          x={16}
          y={74}
          w={298}
          h={50}
          title="Till"
          detail="cart · payment"
        />
        <Node
          x={16}
          y={132}
          w={298}
          h={50}
          title="Customer portal"
          detail="balance · pre-order"
        />
        <Arrow marker="sw-arrow-tall" from={[165, 186]} to={[165, 212]} />
        <Node
          x={16}
          y={216}
          w={298}
          h={58}
          title="API layer"
          detail="RTK Query + Axios"
          primary
        />
        <Arrow marker="sw-arrow-tall" from={[82, 278]} to={[82, 304]} />
        <Arrow marker="sw-arrow-tall" from={[248, 278]} to={[248, 304]} />
        <Node
          x={16}
          y={308}
          w={132}
          h={52}
          title="Query cache"
          detail="products · sales"
        />
        <Node
          x={182}
          y={308}
          w={132}
          h={52}
          title="Tab storage"
          detail="session · drafts"
        />
        <Arrow
          marker="sw-arrow-tall"
          from={[165, 278]}
          to={[165, 416]}
          label="JSON"
          labelAt={[174, 409]}
          labelAnchor="start"
        />
        <Node
          x={16}
          y={420}
          w={298}
          h={54}
          title="Spring Boot API"
          detail="rules · roles"
        />
        <Arrow
          marker="sw-arrow-tall"
          from={[165, 478]}
          to={[165, 506]}
          label="SQL"
          labelAt={[174, 496]}
          labelAnchor="start"
        />
        <Node
          x={16}
          y={510}
          w={298}
          h={54}
          title="PostgreSQL"
          detail="stock · ledger"
        />
      </svg>
    </>
  );
}
