import { Download, ExternalLink, FileText } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import ActionButton from "@/components/ui/action-button";
import { CV_DOCUMENT_URL, CV_DOWNLOAD_FILENAME } from "@/data/cv";

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CvModal({ isOpen, onClose }: CvModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="flex h-[88svh] w-[calc(100vw-1.5rem)] max-w-4xl flex-col gap-4 border-slate-200 bg-white p-4 text-slate-900 sm:p-6">
        <DialogHeader className="pr-8 text-left">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <DialogTitle className="text-xl font-bold text-slate-950 sm:text-2xl">
                Curriculum Vitae
              </DialogTitle>
              <DialogDescription className="mt-1 text-sm text-slate-600">
                Victor Oyeleke · Software Engineer
              </DialogDescription>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <ActionButton
                variant="light"
                size="sm"
                href={CV_DOCUMENT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-10 !px-3.5 !py-2 !text-xs sm:!text-sm"
              >
                Open PDF
                <ExternalLink aria-hidden="true" className="size-3.5" />
              </ActionButton>
              <ActionButton
                size="sm"
                href={CV_DOCUMENT_URL}
                download={CV_DOWNLOAD_FILENAME}
                className="min-h-10 !px-3.5 !py-2 !text-xs sm:!text-sm"
              >
                <Download aria-hidden="true" className="size-3.5" />
                Download
              </ActionButton>
            </div>
          </div>
        </DialogHeader>

        <div className="min-h-0 flex-1 overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
          <object
            data={`${CV_DOCUMENT_URL}#view=FitH`}
            type="application/pdf"
            aria-label="Victor Oyeleke Curriculum Vitae"
            className="h-full w-full"
          >
            <div className="flex h-full flex-col items-center justify-center px-6 text-center">
              <span className="mb-3 grid size-12 place-items-center rounded-full bg-teal-50 text-teal-800">
                <FileText aria-hidden="true" className="size-6" />
              </span>
              <p className="text-sm font-medium text-slate-800">
                Inline PDF preview isn&apos;t supported in this browser.
              </p>
              <a
                href={CV_DOCUMENT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 text-sm font-semibold text-teal-800 underline underline-offset-4"
              >
                Open CV in a new tab
              </a>
            </div>
          </object>
        </div>
      </DialogContent>
    </Dialog>
  );
}
