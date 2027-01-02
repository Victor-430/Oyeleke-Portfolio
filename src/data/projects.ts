import genieDesktop from "@/assets/genie-desktop.webp";
import genieMobile from "@/assets/genie-mobile.webp";
import stockwiseDesktop from "@/assets/stockwise-desktop.webp";
import stockwiseMobile from "@/assets/stockwise-mobile.webp";

export interface ShowcaseProject {
  id: string;
  name: string;
  description: string;
  desktopImage: string;
  desktopAlt: string;
  mobileImage?: string;
  mobileAlt?: string;
  liveUrl: string;
  caseStudyPath?: string;
}

export const genieProject: ShowcaseProject = {
  id: "genie",
  name: "Genie",
  description:
    "Close the loop on every repair. Facility maintenance tracking from reported fault to verified repair, with cost approvals and an audit trail.",
  desktopImage: genieDesktop,
  desktopAlt:
    "Genie desktop homepage with glowing yellow-lime Genie wordmark and Close the loop on every repair headline",
  mobileImage: genieMobile,
  mobileAlt: "Genie mobile homepage displayed on an iPhone 15 Pro",
  liveUrl: "https://genie-sigma-two.vercel.app",
  caseStudyPath: "/projects/genie",
};

export const stockwiseProject: ShowcaseProject = {
  id: "stockwise",
  name: "Stockwise",
  description:
    "Know your stock. Trust your credit. A clear, focused interface for keeping track of inventory and credit.",
  desktopImage: stockwiseDesktop,
  desktopAlt:
    "Stockwise desktop homepage, with bold white lettering and a lime-green naira coin",
  mobileImage: stockwiseMobile,
  mobileAlt: "Stockwise mobile homepage displayed on an iPhone 15 Pro",
  liveUrl: "https://stockwise-smoky.vercel.app/",
  caseStudyPath: "/projects/stockwise",
};
