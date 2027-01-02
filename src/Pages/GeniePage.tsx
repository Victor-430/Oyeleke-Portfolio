import { useEffect, type ReactNode } from "react";
import { Link } from "react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import ArchitectureDiagram from "@/components/genie/ArchitectureDiagram";
import AssignmentRace from "@/components/genie/AssignmentRace";
import WorkflowIllustration from "@/components/genie/WorkflowIllustration";
import ActionButton from "@/components/ui/action-button";

const requirements = [
  "Track every fault through 7 statuses from reported to verified closed",
  "Allow only one manager assignment when two managers assign at once",
  "Require finance approval on cost estimates before work starts, with an audited urgent override path",
  "Enforce employee, manager, technician and finance permissions on the server, keeping billing hidden from employees",
];

const dataModel = [
  {
    name: "MaintenanceRequest",
    where: "server, moves through the 7-status workflow",
    fields: [
      "id",
      "reference",
      "priority",
      "status",
      "override",
      "actualCostKobo",
      "version",
    ],
  },
  {
    name: "Estimate",
    where: "server, one undecided estimate per request",
    fields: [
      "id",
      "requestId",
      "amountKobo",
      "submittedBy",
      "decision",
      "decidedBy",
    ],
  },
  {
    name: "StatusHistory",
    where: "server, append-only via database trigger",
    fields: ["requestId", "fromStatus", "toStatus", "actorId", "note", "at"],
  },
  {
    name: "Receipt",
    where: "server + private Cloudinary storage",
    fields: ["id", "uploadedBy", "status", "originalName", "format", "bytes"],
  },
];

const endpoints = [
  {
    call: "POST /requests",
    note: "Requires an Idempotency-Key UUID. Replaying the same key returns the original request; a mismatched body returns 422.",
  },
  {
    call: "PUT /requests/:id/assignment",
    note: "Sends the expected version. If another manager assigned first, the server refuses with 409 ALREADY_ASSIGNED.",
  },
  {
    call: "POST /requests/:id/estimates · PUT /estimates/:id/decision",
    note: "Estimates are whole kobo only. Finance cannot approve its own submission, and a rejection returns the job to ASSIGNED.",
  },
  {
    call: "POST /requests/:id/transitions",
    note: "Runs start work, urgent override with mandatory reason, completion or verification — writing an audit history row in the same transaction.",
  },
  {
    call: "POST /receipts · GET /receipts/:id/file",
    note: "Re-encodes uploaded images server-side to strip location metadata and streams files privately with no-store headers.",
  },
];

const optimizations = [
  "TypeScript types are generated straight from contract/openapi.yaml with openapi-typescript",
  "Frontend developed and tested against a local Prism mock server before backend routes landed",
  "TanStack Query caches server state with a 30s stale window and never retries 4xx validation or conflict errors",
  "Every request attaches a UUID X-Request-Id and returns RFC 9457 application/problem+json errors",
  "Database CHECK constraints enforce rules even if application checks are bypassed (no self-verification, no unreviewed override close)",
  "Neon uses pooled connections for Spring Boot runtime and a direct endpoint for Flyway migrations",
];

const focusRing =
  "focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#E1EE04]";

function Section({
  letter,
  title,
  className = "",
  children,
}: {
  letter: string;
  title: string;
  className?: string;
  children: ReactNode;
}) {
  const id = `genie-${title.toLowerCase().replace(/\W+/g, "-")}`;
  return (
    <section aria-labelledby={id} className={className}>
      <h2
        id={id}
        className="mb-6 flex items-center gap-3 text-xl font-semibold text-white"
      >
        <span
          aria-hidden="true"
          className="grid size-7 place-items-center rounded-md border border-[#E1EE04]/60 font-mono text-sm text-[#E1EE04]"
        >
          {letter}
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

function BulletList({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-7">
          <span
            aria-hidden="true"
            className="mt-[11px] size-1.5 shrink-0 rounded-full bg-[#E1EE04]"
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function GeniePage() {
  useEffect(() => {
    const previous = document.title;
    document.title = "How Genie is built | Victor Oyeleke";
    return () => {
      document.title = previous;
    };
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#0D0D0D] bg-[radial-gradient(60rem_36rem_at_85%_0%,rgb(225_238_4/0.09),transparent)] bg-no-repeat text-[#C1C1C1] [color-scheme:dark]">
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-6 sm:px-8">
        <Link
          to="/"
          className={`inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-medium text-[#C1C1C1] transition-colors hover:text-white ${focusRing}`}
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          Back to portfolio
        </Link>

        <main>
          <header className="grid items-center gap-10 pb-12 pt-8 md:grid-cols-[1fr_1.05fr] md:pb-14">
            <div>
              <h1 className="text-5xl font-bold tracking-tight text-white sm:text-7xl">
                Genie
              </h1>
              <p className="mt-3 text-xl font-semibold text-[#E1EE04] sm:text-2xl">
                Product owner & interface engineer
              </p>
              <p className="mt-5 max-w-md text-pretty text-lg leading-8">
                A facility maintenance tracker that follows every fault from
                report to verified repair, with cost approvals and an immutable
                audit trail.
              </p>
              <p className="mt-4 max-w-md text-pretty leading-7">
                Proposed as a TeSA Cohort 6 side project and built by a team of
                four.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ActionButton
                  variant="genie"
                  href="https://genie-sigma-two.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open Genie
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </ActionButton>
                <ActionButton
                  variant="light"
                  href="https://github.com/AMAZEEN12/Genie"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View repository
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </ActionButton>
              </div>
            </div>
            <WorkflowIllustration className="w-full max-w-lg justify-self-center opacity-85 md:max-w-none" />
          </header>

          <Section
            letter="R"
            title="Requirements"
            className="border-t border-white/15 py-12"
          >
            <BulletList
              items={requirements}
              className="grid gap-x-12 gap-y-2 md:grid-cols-2"
            />
          </Section>

          <div className="grid gap-10 border-t border-white/15 py-12 lg:grid-cols-[1fr_2fr] lg:gap-0">
            <Section letter="A" title="Architecture" className="lg:pr-10">
              <div className="max-w-prose space-y-4 leading-7">
                <p>
                  Genie is a contract-first React 19 and TypeScript app backed
                  by a Spring Boot 4 service on Render and PostgreSQL on Neon.
                </p>
                <p>
                  Role-scoped screens talk to a single typed HTTP client backed
                  by TanStack Query. The server re-checks roles on every request
                  and strips billing fields whenever an employee fetches a
                  request.
                </p>
                <p>
                  Receipt images and PDFs are re-encoded server-side to strip
                  EXIF metadata and streamed privately so Cloudinary credentials
                  and raw URLs never reach the browser.
                </p>
              </div>
            </Section>
            <div className="lg:border-l lg:border-white/15 lg:pl-10">
              <ArchitectureDiagram />
            </div>
          </div>

          <section
            aria-labelledby="genie-assignment-race"
            className="rounded-2xl border border-white/15 bg-[#1A1A1A] p-6 sm:p-10"
          >
            <div className="mb-8 grid gap-6 lg:grid-cols-2 lg:gap-12">
              <div>
                <h2
                  id="genie-assignment-race"
                  className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl"
                >
                  Two managers, one open fault
                </h2>
                <p className="mt-4 max-w-prose leading-7">
                  When managers race to assign the same reported fault in
                  parallel, exactly one assignment succeeds with{" "}
                  <code className="font-mono text-white">200</code> and every
                  competing request receives{" "}
                  <code className="font-mono text-white">
                    409 ALREADY_ASSIGNED
                  </code>
                  . Removing the guard on branch{" "}
                  <code className="font-mono text-[#E1EE04]">
                    evidence/no-assignment-guard
                  </code>{" "}
                  makes the concurrency suite fail.
                </p>
              </div>
              <div className="self-end">
                <p className="mb-3 text-sm">
                  The guard is an optimistic version check inside a single
                  conditional SQL update:
                </p>
                <pre className="overflow-x-auto rounded-lg border border-white/15 bg-[#0D0D0D] p-4 font-mono text-[13px] leading-6 text-[#C1C1C1]">
                  <code>
                    {
                      "UPDATE maintenance_request\nSET status = 'ASSIGNED', technician_id = :t,\n    version = version + 1\nWHERE id = :id\n  "
                    }
                    <span className="text-[#E1EE04]">
                      AND status = &apos;REPORTED&apos; AND version = :v
                    </span>
                  </code>
                </pre>
              </div>
            </div>
            <AssignmentRace />
          </section>

          <div className="mt-12 grid gap-12 border-t border-white/15 py-12 lg:grid-cols-2 lg:gap-0">
            <Section letter="D" title="Data model" className="lg:pr-10">
              <dl className="space-y-6">
                {dataModel.map(({ name, where, fields }) => (
                  <div key={name}>
                    <dt>
                      <span className="font-semibold text-white">{name}</span>{" "}
                      <span className="text-sm">{where}</span>
                    </dt>
                    <dd className="mt-1 font-mono text-[13px] leading-6 text-[#E1EE04]">
                      {fields.join(" · ")}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 max-w-prose leading-7">
                Money is stored as whole kobo (BIGINT), and a Postgres trigger
                blocks any update or delete on{" "}
                <code className="font-mono text-white">status_history</code> so
                the repair audit log stays append-only.
              </p>
            </Section>
            <Section
              letter="I"
              title="Interface (API)"
              className="lg:border-l lg:border-white/15 lg:pl-10"
            >
              <dl className="space-y-6">
                {endpoints.map(({ call, note }) => (
                  <div key={call}>
                    <dt className="break-words font-mono text-[13px] leading-6 text-[#E1EE04]">
                      {call}
                    </dt>
                    <dd className="mt-1 max-w-prose leading-7">{note}</dd>
                  </div>
                ))}
              </dl>
            </Section>
          </div>

          <Section
            letter="O"
            title="Optimizations & reliability"
            className="border-t border-white/15 py-12"
          >
            <BulletList
              items={optimizations}
              className="grid gap-x-12 gap-y-2 md:grid-cols-2"
            />
          </Section>
        </main>

        <footer className="border-t border-white/15 pt-6 text-sm leading-6">
          Genie was a TeSA Cohort 6 Team 3 side project. All users, buildings,
          costs and maintenance requests in the live demo are fictional.
        </footer>
      </div>
    </div>
  );
}
