import { FileText, Loader2 } from "lucide-react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import {
  lazy,
  Suspense,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
} from "react";
import { cancelSmoothScroll, smoothScrollToId } from "@/lib/smoothScroll";
import { cn } from "@/lib/utils";

let cvModalPromise: Promise<typeof import("./CvModal")> | null = null;
const loadCvModal = () => {
  if (!cvModalPromise) {
    cvModalPromise = import("./CvModal").catch((error) => {
      cvModalPromise = null;
      throw error;
    });
  }
  return cvModalPromise;
};
const CvModal = lazy(loadCvModal);

const navItems = [
  { id: "projects", label: "Projects" },
  { id: "workflow", label: "Workflow" },
  { id: "tools", label: "Tools" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

type NavSectionId = (typeof navItems)[number]["id"];

export default function GlassNav() {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [activeId, setActiveId] = useState<NavSectionId | null>(null);
  const [cvOpen, setCvOpen] = useState(false);
  const [cvLoaded, setCvLoaded] = useState(false);
  const [cvLoading, setCvLoading] = useState(false);

  const listRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [pill, setPill] = useState({ left: 0, width: 0, ready: false });

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const hero = document.getElementById("hero");
      const heroBottom = hero
        ? hero.getBoundingClientRect().bottom
        : window.innerHeight - window.scrollY;
      const pastHero = heroBottom <= 120;
      setVisible(pastHero);

      if (!pastHero) {
        setActiveId(null);
        return;
      }

      const nearBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 28;
      if (nearBottom) {
        setActiveId("contact");
        return;
      }

      const probe = Math.min(window.innerHeight * 0.38, 320);
      let current: NavSectionId | null = null;
      for (const item of navItems) {
        const section = document.getElementById(item.id);
        if (section && section.getBoundingClientRect().top <= probe) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelSmoothScroll();
    };
  }, []);

  useLayoutEffect(() => {
    const syncPill = () => {
      if (!activeId) {
        setPill((prev) => (prev.ready ? { ...prev, ready: false } : prev));
        return;
      }
      const el = itemRefs.current[activeId];
      if (!el) return;
      setPill({ left: el.offsetLeft, width: el.offsetWidth, ready: true });
    };

    syncPill();
    const list = listRef.current;
    if (!list) return undefined;
    const observer = new ResizeObserver(syncPill);
    observer.observe(list);
    return () => observer.disconnect();
  }, [activeId, visible]);

  const handleSectionClick = (
    event: MouseEvent<HTMLAnchorElement>,
    id: NavSectionId,
  ) => {
    event.preventDefault();
    setActiveId(id);
    smoothScrollToId(id, {
      offset: id === "contact" ? 24 : 76,
      reducedMotion: Boolean(reduceMotion),
    });
  };

  const preloadCv = () => {
    loadCvModal().catch(() => {});
  };

  const openCv = async () => {
    if (cvLoading) return;
    setCvLoading(true);
    try {
      await loadCvModal();
      setCvLoaded(true);
      setCvOpen(true);
    } finally {
      setCvLoading(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {visible && (
          <div className="pointer-events-none fixed inset-x-0 top-3 z-40 flex justify-center px-2 sm:top-4 sm:px-4">
            <m.nav
              aria-label="Section navigation"
              initial={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -18, scale: 0.96 }
              }
              animate={
                reduceMotion
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0, scale: 1 }
              }
              exit={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -14, scale: 0.97 }
              }
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto flex max-w-full items-center rounded-full border border-white/80 bg-white/70 p-1 shadow-[0_14px_38px_-12px_rgba(15,23,42,0.2),0_2px_8px_-2px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] ring-1 ring-slate-900/[0.06] backdrop-blur-xl backdrop-saturate-150 sm:p-1.5"
            >
              <div
                ref={listRef}
                className="relative flex items-center"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute inset-y-0 left-0 rounded-full bg-teal-900/[0.09] ring-1 ring-teal-800/15",
                    !reduceMotion &&
                      "transition-[transform,width,opacity] duration-300",
                    pill.ready ? "opacity-100" : "opacity-0",
                  )}
                  style={{
                    width: pill.width,
                    transform: `translate3d(${pill.left}px, 0, 0)`,
                    transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                />

                {navItems.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <a
                      key={item.id}
                      ref={(node) => {
                        itemRefs.current[item.id] = node;
                      }}
                      href={`#${item.id}`}
                      onClick={(event) => handleSectionClick(event, item.id)}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "relative z-10 inline-flex min-h-9 items-center whitespace-nowrap rounded-full px-1.5 py-1.5 text-[11px] font-medium transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 min-[390px]:px-2.5 sm:min-h-10 sm:px-3.5 sm:text-sm",
                        isActive
                          ? "font-semibold text-teal-900"
                          : "text-slate-700 hover:text-slate-950",
                      )}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </div>

              <span
                aria-hidden="true"
                className="mx-1 h-4 w-px shrink-0 bg-slate-300/80 sm:mx-1.5 sm:h-5"
              />

              <button
                type="button"
                onPointerEnter={preloadCv}
                onFocus={preloadCv}
                onClick={openCv}
                disabled={cvLoading}
                aria-busy={cvLoading}
                className="inline-flex min-h-9 shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-teal-800 px-2.5 py-1.5 text-[11px] font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-teal-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 disabled:opacity-70 sm:min-h-10 sm:gap-1.5 sm:px-3.5 sm:text-sm"
              >
                {cvLoading ? (
                  <Loader2
                    aria-hidden="true"
                    className="size-3.5 animate-spin sm:size-4"
                  />
                ) : (
                  <FileText
                    aria-hidden="true"
                    className="size-3.5 sm:size-4"
                  />
                )}
                CV
              </button>
            </m.nav>
          </div>
        )}
      </AnimatePresence>

      {cvLoaded && (
        <Suspense fallback={null}>
          <CvModal isOpen={cvOpen} onClose={() => setCvOpen(false)} />
        </Suspense>
      )}
    </>
  );
}
