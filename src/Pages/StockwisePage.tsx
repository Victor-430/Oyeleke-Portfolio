import { useEffect, type ReactNode } from "react";
import { Link } from "react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import ArchitectureDiagram from "@/components/stockwise/ArchitectureDiagram";
import LastUnitRace from "@/components/stockwise/LastUnitRace";
import ShelfIllustration from "@/components/stockwise/ShelfIllustration";

const requirements = [
  "Record paid and credit sales at the till",
  "Never sell stock that isn't there, even with two phones selling at once",
  "Track what each customer owes, repays and holds as store credit",
  "Give owners, assistants and admins different permissions",
];

const dataModel = [
  {
    name: "Product",
    where: "server, shown in the catalogue and at the till",
    fields: ["id", "name", "priceKobo", "quantity", "stockState", "version"],
  },
  {
    name: "Cart",
    where: "browser, kept in tab storage",
    fields: ["cart", "paymentType", "customerId", "dueDate"],
  },
  {
    name: "Sale",
    where: "server, shown on receipts and in history",
    fields: ["reference", "lines", "totalKobo", "unpaidKobo"],
  },
  {
    name: "Customer",
    where: "server, shown in the directory and portal",
    fields: ["displayName", "balanceKobo", "storeCreditKobo"],
  },
];

const endpoints = [
  {
    call: "GET /products?q&category&page&size",
    note: "Pages with a total count. The server decides whether each product is in stock, low or out.",
  },
  {
    call: "POST /sales { paymentType, lines }",
    note: "Carries an idempotency key, so a retry returns the first sale instead of making a second.",
  },
  {
    call: "PATCH /products/:id",
    note: "Sends the version being edited. If someone else saved first, the server refuses with 412.",
  },
  {
    call: "POST /sales/:id/reversal",
    note: "Restores the stock and the customer's balance. Assistants need a six-digit code from an owner or admin.",
  },
  {
    call: "POST /portal/customer/:token/orders",
    note: "Opens from a private link with no login. Checks stock, then prepares a WhatsApp message to the shop.",
  },
];

const optimizations = [
  "Each shop screen loads its own code when it's opened",
  "An unfinished sale survives a refresh and keeps its original key",
  "Product edits appear at once and roll back if the server refuses",
  "Recording a sale refreshes products, customers and history together",
  "Sales lock products in the same order, so two tills can't deadlock",
  "Fonts ship with the app, with no third-party font request",
];

const focusRing =
  "focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#b7e737]";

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
  const id = `stockwise-${title.toLowerCase().replace(/\W+/g, "-")}`;
  return (
    <section aria-labelledby={id} className={className}>
      <h2
        id={id}
        className="mb-6 flex items-center gap-3 text-xl font-semibold text-white"
      >
        <span
          aria-hidden="true"
          className="grid size-7 place-items-center rounded-md border border-[#b7e737]/60 font-mono text-sm text-[#b7e737]"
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
            className="mt-[11px] size-1.5 shrink-0 rounded-full bg-[#b7e737]"
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function StockwisePage() {
  useEffect(() => {
    const previous = document.title;
    document.title = "How Stockwise is built | Oyeleke Victor";
    return () => {
      document.title = previous;
    };
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#0b0b0a] bg-[radial-gradient(60rem_36rem_at_85%_0%,rgb(183_231_55/0.09),transparent)] bg-no-repeat text-[#c1c1c1] [color-scheme:dark]">
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-6 sm:px-8">
        <Link
          to="/"
          className={`inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-medium text-[#c1c1c1] transition-colors hover:text-white ${focusRing}`}
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          Back to portfolio
        </Link>

        <main>
          <header className="grid items-center gap-10 pb-12 pt-8 md:grid-cols-[1fr_1.05fr] md:pb-14">
            <div>
              <h1 className="text-5xl font-bold tracking-tight text-white sm:text-7xl">
                Stockwise
              </h1>
              <p className="mt-3 text-xl font-semibold text-[#b7e737] sm:text-2xl">
                Interface engineer
              </p>
              <p className="mt-5 max-w-md text-pretty text-lg leading-8">
                A stock and credit ledger for small shops, where staff record
                sales and customers check what they owe.
              </p>
              <p className="mt-4 max-w-md text-pretty leading-7">
                Built by a team of four.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="https://stockwise-smoky.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-12 items-center gap-2 rounded-full bg-[#b7e737] px-6 font-semibold text-[#0b0b0a] transition-colors hover:bg-[#c4ee54] ${focusRing}`}
                >
                  Open Stockwise
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
              </div>
            </div>
            <ShelfIllustration className="w-full max-w-lg justify-self-center opacity-80 md:max-w-none" />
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
                  Stockwise is a single-page React app. Before a shop page
                  opens, its route checks the session and role with the server.
                </p>
                <p>
                  Every request goes through one API layer, which adds the login
                  and caches results. Before recording a sale, the till skips
                  the cache and checks the account and stock again.
                </p>
                <p>
                  Prices, stock and permissions are decided by the server, so
                  the browser is never trusted with money.
                </p>
              </div>
            </Section>
            <div className="lg:border-l lg:border-white/15 lg:pl-10">
              <ArchitectureDiagram />
            </div>
          </div>

          <section
            aria-labelledby="stockwise-last-unit"
            className="rounded-2xl border border-white/15 bg-[#121211] p-6 sm:p-10"
          >
            <div className="mb-8 grid gap-6 lg:grid-cols-2 lg:gap-12">
              <div>
                <h2
                  id="stockwise-last-unit"
                  className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl"
                >
                  Ten phones, one unit left
                </h2>
                <p className="mt-4 max-w-prose leading-7">
                  The team tested the worst moment in a shop: ten devices
                  selling the last item at once. One sale is recorded and nine
                  are refused. With the protection removed, all ten went through
                  and stock fell to −9.
                </p>
              </div>
              <div className="self-end">
                <p className="mb-3 text-sm">
                  The guard is a condition on the stock update, backed by a
                  database rule that quantity can’t go below zero:
                </p>
                <pre className="overflow-x-auto rounded-lg border border-white/15 bg-[#0b0b0a] p-4 font-mono text-[13px] leading-6 text-[#c1c1c1]">
                  <code>
                    {
                      "UPDATE product\nSET quantity = quantity - :quantity\nWHERE id = :id AND active\n  "
                    }
                    <span className="text-[#b7e737]">
                      AND quantity &gt;= :quantity
                    </span>
                  </code>
                </pre>
              </div>
            </div>
            <LastUnitRace />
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
                    <dd className="mt-1 font-mono text-[13px] leading-6 text-[#b7e737]">
                      {fields.join(" · ")}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 max-w-prose leading-7">
                Money is stored as whole kobo, never decimals, so totals always
                add up.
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
                    <dt className="break-words font-mono text-[13px] leading-6 text-[#b7e737]">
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
            title="Optimizations"
            className="border-t border-white/15 py-12"
          >
            <BulletList
              items={optimizations}
              className="grid gap-x-12 gap-y-2 md:grid-cols-2"
            />
          </Section>
        </main>

        <footer className="border-t border-white/15 pt-6 text-sm leading-6">
          Stockwise was a TeSA Cohort 6 capstone project. All shop data in the
          demo is fictional.
        </footer>
      </div>
    </div>
  );
}
