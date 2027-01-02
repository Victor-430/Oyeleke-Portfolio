import { Loader2, Mail } from "lucide-react";
import { m, useReducedMotion } from "motion/react";
import { lazy, Suspense, useState } from "react";
import ActionButton from "@/components/ui/action-button";

// The form pulls in the calendar, dialog, and toast code, so download it only when needed.
let bookingPromise: Promise<typeof import("./BookingForm")> | null = null;
const loadBookingForm = () => {
  if (!bookingPromise) {
    bookingPromise = import("./BookingForm").catch((error) => {
      bookingPromise = null;
      throw error;
    });
  }
  return bookingPromise;
};
const BookingForm = lazy(loadBookingForm);

const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/Victor-430/",
    external: true,
    path: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/oyeleke-victor/",
    external: true,
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
  {
    name: "X",
    url: "#",
    external: false,
    path: "M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z",
  },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const reduceMotion = useReducedMotion();
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  // Stays mounted after the first open, to keep typed details and the close animation.
  const [bookingLoaded, setBookingLoaded] = useState(false);
  const [isLoadingBooking, setIsLoadingBooking] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);

  const preloadBooking = () => {
    loadBookingForm().catch(() => {});
  };

  const openBooking = async () => {
    if (isLoadingBooking) return;
    setBookingError(null);
    setIsLoadingBooking(true);
    try {
      await loadBookingForm();
      setBookingLoaded(true);
      setIsBookingOpen(true);
    } catch {
      setBookingError("The booking form couldn't load. Please try again.");
    } finally {
      setIsLoadingBooking(false);
    }
  };

  return (
    <>
      <div id="contact" className="overflow-hidden pt-4">
        <m.footer
          initial={reduceMotion ? false : { opacity: 0, y: 44 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative text-zinc-300"
        >
          {/* Sweeping convex dome arc transitioning from the page into charcoal black */}
          <svg
            viewBox="0 0 1440 96"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="-mb-px block h-10 w-full sm:h-16 md:h-20"
          >
            <path
              d="M0,96 L0,84 Q720,-80 1440,84 L1440,96 Z"
              fill="#141517"
            />
            <path
              d="M0,84 Q720,-80 1440,84"
              fill="none"
              stroke="rgba(255,255,255,0.07)"
              strokeWidth="1.5"
            />
          </svg>

          <div className="bg-[#141517] px-4 pb-10 pt-10 sm:px-6 sm:pb-12 sm:pt-14">
            <div className="mx-auto max-w-6xl">
              {/* CTA & Social Links */}
              <m.div
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col items-center text-center"
              >
                <p className="mb-6 whitespace-nowrap text-[clamp(0.84rem,3.85vw,1.125rem)] font-medium text-zinc-200">
                  Have a project in mind? Tell me what you need.
                </p>

                <ActionButton
                  onPointerEnter={preloadBooking}
                  onFocus={preloadBooking}
                  onClick={openBooking}
                  disabled={isLoadingBooking}
                  aria-busy={isLoadingBooking}
                >
                  {isLoadingBooking ? (
                    <>
                      <Loader2
                        aria-hidden="true"
                        className="size-4 animate-spin"
                      />
                      Loading booking form...
                    </>
                  ) : (
                    "Book a project conversation"
                  )}
                </ActionButton>

                {bookingError && (
                  <p role="alert" className="mt-3 text-sm text-red-400">
                    {bookingError}
                  </p>
                )}

                <div className="mt-9 flex items-center justify-center gap-4">
                  {socialLinks.map((link) => (
                    <m.a
                      key={link.name}
                      href={link.url}
                      aria-label={link.name}
                      {...(link.external && {
                        target: "_blank",
                        rel: "noopener noreferrer",
                      })}
                      whileHover={
                        reduceMotion ? undefined : { scale: 1.1, y: -3 }
                      }
                      whileTap={reduceMotion ? undefined : { scale: 0.94 }}
                      className="flex size-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-300 transition-colors duration-200 hover:border-teal-400/50 hover:bg-white/[0.09] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                        className="size-[18px]"
                      >
                        <path d={link.path} />
                      </svg>
                    </m.a>
                  ))}
                  <m.a
                    href="mailto:oluwatobivictor430@gmail.com"
                    aria-label="Email"
                    whileHover={
                      reduceMotion ? undefined : { scale: 1.1, y: -3 }
                    }
                    whileTap={reduceMotion ? undefined : { scale: 0.94 }}
                    className="flex size-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-300 transition-colors duration-200 hover:border-teal-400/50 hover:bg-white/[0.09] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
                  >
                    <Mail aria-hidden="true" className="size-[18px]" />
                  </m.a>
                </div>
              </m.div>
            </div>

            {/* Stamped / debossed background impression */}
            <m.div
              aria-hidden="true"
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.85,
                delay: 0.18,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="pointer-events-none mx-auto mt-12 w-full max-w-[96rem] select-none overflow-hidden px-1 py-1 sm:mt-16 sm:px-2"
            >
              <p
                className="whitespace-nowrap text-center text-[clamp(1.3rem,6.65vw,7.25rem)] font-bold uppercase leading-[1.04] tracking-[-0.035em] text-[#b0d5ec] opacity-[0.16]"
                style={{
                  textShadow:
                    "0 -1.5px 1px rgba(0, 0, 0, 0.9), 0 1px 0 rgba(255, 255, 255, 0.15)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, rgba(0, 0, 0, 0.95) 14%, rgba(0, 0, 0, 0.45) 64%, rgba(0, 0, 0, 0) 100%)",
                  maskImage:
                    "linear-gradient(to bottom, rgba(0, 0, 0, 0.95) 14%, rgba(0, 0, 0, 0.45) 64%, rgba(0, 0, 0, 0) 100%)",
                }}
              >
                Architect. Design. Build.
              </p>
            </m.div>

            {/* Copyright — very last element on the page */}
            <div className="mx-auto mt-8 max-w-6xl border-t border-white/10 pt-6 text-center sm:mt-10">
              <p className="text-xs text-zinc-500 sm:text-sm">
                © {currentYear} Victor Oyeleke. All rights reserved.
              </p>
            </div>
          </div>
        </m.footer>
      </div>

      {bookingLoaded && (
        <Suspense fallback={null}>
          <BookingForm
            isOpen={isBookingOpen}
            onClose={() => setIsBookingOpen(false)}
          />
        </Suspense>
      )}
    </>
  );
};

export default Footer;
