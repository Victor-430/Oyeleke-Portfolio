import { m, useReducedMotion } from "motion/react";
import { lazy, Suspense, useState } from "react";
import ActionButton from "@/components/ui/action-button";

// The form pulls in the calendar, dialog, and toast code, so download it only when needed.
const loadBookingForm = () => import("./BookingForm");
const BookingForm = lazy(loadBookingForm);

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const reduceMotion = useReducedMotion();
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  // Stays mounted after the first open, to keep typed details and the close animation.
  const [bookingLoaded, setBookingLoaded] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);

  const preloadBooking = () => {
    loadBookingForm().catch(() => {});
  };
  const openBooking = async () => {
    setBookingError(null);
    try {
      await loadBookingForm();
      setBookingLoaded(true);
      setIsBookingOpen(true);
    } catch {
      setBookingError("The booking form couldn't load. Please try again.");
    }
  };

  const socialLinks = [
    {
      name: "GitHub",
      icon: "https://mlskg9hbc4ct.i.optimole.com/w:64/h:64/q:auto/id:74049a502a3e449609ce1a23bb2f5b4a/directUpload/github.png",
      url: "https://github.com/Victor-430/",
    },
    {
      name: "LinkedIn",
      icon: "https://mlskg9hbc4ct.i.optimole.com/w:64/h:64/q:auto/id:1892a5dc10b5ff8d78132edcd1964df0/directUpload/linkedIn.png",
      url: "https://www.linkedin.com/in/oyeleke-victor/",
    },
    {
      name: "Twitter",
      icon: "https://mlskg9hbc4ct.i.optimole.com/w:64/h:64/q:auto/id:01cd3a24de1a9fc3e3426e3e1b7470d6/directUpload/X.png",
      url: "#",
    },
    {
      name: "Email",
      icon: "https://mlskg9hbc4ct.i.optimole.com/w:64/h:64/q:auto/id:1acae05fb80510d4ae81301ac5c59e1e/directUpload/gmail.png",
      url: "mailto:oluwatobivictor430@gmail.com",
    },
  ];

  return (
    <>
      <footer className="border-t border-slate-200 bg-transparent px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-8 md:grid-cols-3">
            {/* Brand */}
            <m.div
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center md:text-left"
            >
              <h3 className="mb-2 text-2xl font-bold text-slate-950">
                Victor Oyeleke
              </h3>
              <p className="text-slate-600">Software Engineer (React)</p>
            </m.div>

            {/* Social Links */}
            <m.div
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex justify-center space-x-6"
            >
              {socialLinks.map((link) => (
                <m.a
                  key={link.name}
                  href={link.url}
                  whileHover={reduceMotion ? undefined : { scale: 1.2, y: -5 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.9 }}
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-2xl transition-all duration-300 hover:border-teal-700"
                >
                  <img
                    src={link.icon}
                    alt={link.name}
                    width={32}
                    height={24}
                    loading="lazy"
                    decoding="async"
                    className="h-6 w-8"
                  />
                </m.a>
              ))}
            </m.div>

            {/* Copyright */}
            <m.div
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-center md:text-right"
            >
              <p className="text-slate-600">
                © {currentYear} Victor Oyeleke. All rights reserved.
              </p>
              <p className="mt-2 text-sm tracking-wider text-slate-500">
                Built with React & Motion
              </p>
            </m.div>
          </div>

          {/* Additional Footer Content */}
          <m.div
            initial={reduceMotion ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-8 border-t border-slate-200 pt-8 text-center"
          >
            <p className="mb-4 text-slate-600">
              Have a project in mind? Tell me what you need.
            </p>
            <ActionButton
              onPointerEnter={preloadBooking}
              onFocus={preloadBooking}
              onClick={openBooking}
            >
              Book a project conversation
            </ActionButton>
            {bookingError && (
              <p role="alert" className="mt-3 text-sm text-red-600">
                {bookingError}
              </p>
            )}
          </m.div>
        </div>
      </footer>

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
