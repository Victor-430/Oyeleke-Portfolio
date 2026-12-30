import { motion } from "framer-motion";
import { lazy, Suspense, useState } from "react";
import { toast } from "react-toastify";

// The form pulls in the calendar and dialog code, so download it only when needed.
const loadBookingForm = () => import("./BookingForm");
const BookingForm = lazy(loadBookingForm);

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  // Stays mounted after the first open, to keep typed details and the close animation.
  const [bookingLoaded, setBookingLoaded] = useState(false);

  const preloadBooking = () => {
    loadBookingForm().catch(() => {});
  };
  const openBooking = async () => {
    try {
      await loadBookingForm();
      setBookingLoaded(true);
      setIsBookingOpen(true);
    } catch {
      toast.error("The booking form couldn't load. Please try again.");
    }
  };

  const socialLinks = [
    {
      name: "GitHub",
      icon: "https://mlskg9hbc4ct.i.optimole.com/w:auto/h:auto/q:auto/id:74049a502a3e449609ce1a23bb2f5b4a/directUpload/github.png",
      url: "https://github.com/Victor-430/",
    },
    {
      name: "LinkedIn",
      icon: "https://mlskg9hbc4ct.i.optimole.com/w:auto/h:auto/q:auto/id:1892a5dc10b5ff8d78132edcd1964df0/directUpload/linkedIn.png",
      url: "https://www.linkedin.com/in/oyeleke-victor/",
    },
    {
      name: "Twitter",
      icon: "https://mlskg9hbc4ct.i.optimole.com/w:auto/h:auto/q:auto/id:01cd3a24de1a9fc3e3426e3e1b7470d6/directUpload/X.png",
      url: "#",
    },
    {
      name: "Email",
      icon: "https://mlskg9hbc4ct.i.optimole.com/w:auto/h:auto/q:auto/id:1acae05fb80510d4ae81301ac5c59e1e/directUpload/gmail.png",
      url: "mailto:oluwatobivictor430@gmail.com",
    },
  ];

  return (
    <>
      <footer className="border-t border-slate-200 bg-transparent px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-8 md:grid-cols-3">
            {/* Brand */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center md:text-left"
            >
              <h3 className="mb-2 text-2xl font-bold text-slate-950">
                Oyeleke Victor
              </h3>
              <p className="text-slate-600">Software Engineer (React)</p>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex justify-center space-x-6"
            >
              {socialLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.url}
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-2xl transition-all duration-300 hover:border-teal-700"
                >
                  <img src={link.icon} alt={link.name} className="h-6 w-8" />
                </motion.a>
              ))}
            </motion.div>

            {/* Copyright */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-center md:text-right"
            >
              <p className="text-slate-600">
                © {currentYear} Oyeleke Victor. All rights reserved.
              </p>
              <p className="mt-2 text-sm tracking-wider text-slate-500">
                Built with React & Framer Motion
              </p>
            </motion.div>
          </div>

          {/* Additional Footer Content */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-8 border-t border-slate-200 pt-8 text-center"
          >
            <p className="mb-4 text-slate-600">
              Have a project in mind? Tell me what you need.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onPointerEnter={preloadBooking}
              onFocus={preloadBooking}
              onClick={openBooking}
              className="rounded-full bg-teal-900 px-8 py-3 font-semibold text-white transition-colors hover:bg-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-800"
            >
              Book a project conversation
            </motion.button>
          </motion.div>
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
