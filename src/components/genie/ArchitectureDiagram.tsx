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
        fill="#1A1A1A"
        stroke={primary ? "#E1EE04" : "#4a4a47"}
        strokeWidth={primary ? 1.5 : 1}
      />
      <text
        x={cx}
        y={cy - 5}
        textAnchor="middle"
        fontSize={14}
        fontWeight={600}
        fill={primary ? "#E1EE04" : "#ffffff"}
      >
        {title}
      </text>
      <text
        x={cx}
        y={cy + 14}
        textAnchor="middle"
        fontSize={11}
        className="font-mono"
        fill="#A8A8A8"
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
          fill="#A8A8A8"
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
  "In the browser, role-specific pages for employees, managers, technicians and finance talk to one typed API client built on TanStack Query and generated from an OpenAPI 3.1 contract. Requests send JWT bearer tokens, X-Request-Id and Idempotency-Key to a Spring Boot 4 service on Render, which writes workflow guards and append-only history to Neon PostgreSQL and streams private receipts through Cloudinary.";

export default function ArchitectureDiagram() {
  return (
    <>
      <svg
        viewBox="0 0 780 384"
        role="img"
        aria-label={description}
        className="hidden h-auto w-full sm:block"
      >
        <ArrowHead id="genie-arrow-desktop" />

        {/* Browser boundary */}
        <rect
          x={12}
          y={12}
          width={376}
          height={360}
          rx={12}
          fill="none"
          stroke="rgba(255,255,255,0.16)"
          strokeDasharray="4 4"
        />
        <text
          x={28}
          y={36}
          fontSize={11}
          className="font-mono"
          fill="#A8A8A8"
        >
          BROWSER · VERCEL
        </text>

        <Node
          x={26}
          y={58}
          w={152}
          h={56}
          title="Fault & queues"
          detail="Report · My jobs"
        />
        <Node
          x={26}
          y={130}
          w={152}
          h={56}
          title="Approvals"
          detail="Estimates · Overrides"
        />
        <Node
          x={26}
          y={202}
          w={152}
          h={56}
          title="Receipts"
          detail="Upload · Reimburse"
        />

        <Node
          x={214}
          y={114}
          w={160}
          h={88}
          title="Typed API client"
          detail="TanStack Query · OpenAPI"
          primary
        />
        <Node
          x={214}
          y={284}
          w={160}
          h={62}
          title="Browser storage"
          detail="JWT · Session cache"
        />

        {/* Connections inside browser */}
        <Arrow
          from={[178, 86]}
          to={[214, 140]}
          marker="genie-arrow-desktop"
        />
        <Arrow
          from={[178, 158]}
          to={[214, 158]}
          marker="genie-arrow-desktop"
        />
        <Arrow
          from={[178, 230]}
          to={[214, 176]}
          marker="genie-arrow-desktop"
        />
        <Arrow
          from={[294, 202]}
          to={[294, 284]}
          marker="genie-arrow-desktop"
          label="Bearer token"
          labelAt={[302, 246]}
          labelAnchor="start"
        />

        {/* Server boundary — wide gap between browser (388) and server (532) for labels */}
        <rect
          x={532}
          y={12}
          width={236}
          height={360}
          rx={12}
          fill="none"
          stroke="rgba(255,255,255,0.16)"
          strokeDasharray="4 4"
        />
        <text
          x={548}
          y={36}
          fontSize={11}
          className="font-mono"
          fill="#A8A8A8"
        >
          SERVICE · RENDER + NEON
        </text>

        <Node
          x={552}
          y={114}
          w={196}
          h={88}
          title="Spring Boot 4 API"
          detail="Java 25 · Plain SQL · RBAC"
          primary
        />
        <Node
          x={552}
          y={246}
          w={196}
          h={52}
          title="Neon PostgreSQL"
          detail="CHECK guards · Audit log"
        />
        <Node
          x={552}
          y={312}
          w={196}
          h={48}
          title="Private Cloudinary"
          detail="Re-encoded receipt files"
        />

        {/* Browser <-> Server (178px clear span between x=374 and x=552) */}
        <Arrow
          from={[374, 158]}
          to={[552, 158]}
          marker="genie-arrow-desktop"
          label="JSON · Problem+JSON"
          labelAt={[463, 144]}
        />
        <text
          x={463}
          y={178}
          textAnchor="middle"
          fontSize={10.5}
          className="font-mono"
          fill="#E1EE04"
        >
          Idempotency-Key
        </text>

        {/* Server <-> Data stores */}
        <Arrow
          from={[650, 202]}
          to={[650, 246]}
          marker="genie-arrow-desktop"
          label="Flyway + SQL"
          labelAt={[658, 228]}
          labelAnchor="start"
        />
        {/* Route Cloudinary connector cleanly along the right inner margin */}
        <line x1={748} y1={174} x2={758} y2={174} stroke="#8c8c8a" />
        <line x1={758} y1={174} x2={758} y2={336} stroke="#8c8c8a" />
        <line
          x1={758}
          y1={336}
          x2={748}
          y2={336}
          stroke="#8c8c8a"
          markerEnd="url(#genie-arrow-desktop)"
        />
      </svg>

      {/* Stacked mobile version */}
      <svg
        viewBox="0 0 340 436"
        role="img"
        aria-label={description}
        className="h-auto w-full sm:hidden"
      >
        <ArrowHead id="genie-arrow-mobile" />
        <Node
          x={20}
          y={12}
          w={300}
          h={56}
          title="Role screens"
          detail="Faults · Approvals · Receipts"
        />
        <Arrow
          from={[170, 68]}
          to={[170, 108]}
          marker="genie-arrow-mobile"
        />
        <Node
          x={20}
          y={108}
          w={300}
          h={62}
          title="Typed API client"
          detail="TanStack Query · OpenAPI 3.1"
          primary
        />
        <Arrow
          from={[170, 170]}
          to={[170, 218]}
          marker="genie-arrow-mobile"
          label="JSON · Idempotency-Key"
          labelAt={[180, 198]}
          labelAnchor="start"
        />
        <Node
          x={20}
          y={218}
          w={300}
          h={62}
          title="Spring Boot 4 API"
          detail="Java 25 · JdbcClient · RBAC"
          primary
        />
        <Arrow
          from={[110, 280]}
          to={[110, 326]}
          marker="genie-arrow-mobile"
        />
        <Arrow
          from={[230, 280]}
          to={[230, 326]}
          marker="genie-arrow-mobile"
        />
        <Node
          x={20}
          y={326}
          w={142}
          h={64}
          title="Neon Postgres"
          detail="CHECK · Audit"
        />
        <Node
          x={178}
          y={326}
          w={142}
          h={64}
          title="Cloudinary"
          detail="Private stream"
        />
      </svg>
    </>
  );
}
