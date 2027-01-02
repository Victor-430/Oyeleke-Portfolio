import React, { useState } from "react";
import { Calendar as CalendarIcon, Clock, Loader2, Mail } from "lucide-react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import ActionButton from "@/components/ui/action-button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { Slide, ToastContainer, toast } from "react-toastify";

interface BookingFormProps {
  isOpen: boolean;
  onClose: () => void;
}

const BookingForm = ({ isOpen, onClose }: BookingFormProps) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: undefined as Date | undefined,
    time: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const timeSlots = [
    "09:00",
    "09:30",
    "10:00",
    "10:30",
    "11:00",
    "11:30",
    "12:00",
    "12:30",
    "13:00",
    "13:30",
    "14:00",
    "14:30",
    "15:00",
    "15:30",
    "16:00",
    "16:30",
    "17:00",
    "17:30",
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.title ||
      !formData.description ||
      !formData.date ||
      !formData.time
    ) {
      toast.error("Please fill in all required field", {
        transition: Slide,
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const appointmentDateTime = `${format(formData.date, "PPP")} at ${formData.time}`;

      // Create mailto link with booking details
      const subject = encodeURIComponent(`Booking Request: ${formData.title}`);
      const body = encodeURIComponent(`
New Booking Request

Title: ${formData.title}

Description:
${formData.description}

Requested Date & Time: ${appointmentDateTime}

Please confirm this appointment at your earliest convenience.

Best regards
      `);

      const mailtoLink = `mailto:oluwatobivictor430@gmail.com?subject=${subject}&body=${body}`;
      window.location.href = mailtoLink;

      toast.info("Please send the email to complete your request.", {
        transition: Slide,
      });

      // Reset form
      setFormData({
        title: "",
        description: "",
        date: undefined,
        time: "",
      });

      onClose();
    } catch (error) {
      toast.error("Failed to create booking request. Please try again.", {
        transition: Slide,
      });
      throw error;
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <ToastContainer />
      <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-h-[90svh] overflow-y-auto border-slate-300 bg-white text-slate-900 sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-slate-950">
            Book an Appointment
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-900">
              Title *
            </label>
            <Input
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              placeholder="e.g., Project Discussion, Consultation"
              className="border-slate-300 bg-white text-slate-900 placeholder:text-slate-500"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-900">
              Description *
            </label>
            <Textarea
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="Please describe what you'd like to discuss or the purpose of this meeting"
              className="min-h-[100px] border-slate-300 bg-white text-slate-900 placeholder:text-slate-500"
              required
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-900">
                Date *
              </label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start border-slate-300 bg-white text-left font-normal text-slate-900 hover:bg-white",
                      !formData.date && "text-slate-500",
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {formData.date
                      ? format(formData.date, "PPP")
                      : "Pick a date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className="w-auto border-slate-300 bg-white p-0"
                  align="start"
                >
                  <Calendar
                    mode="single"
                    selected={formData.date}
                    onSelect={(date) => setFormData({ ...formData, date })}
                    disabled={(date) => date < new Date()}
                    className="pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-900">
                Time *
              </label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start border-slate-300 bg-white text-left font-normal text-slate-900 hover:bg-white",
                      !formData.time && "text-slate-500",
                    )}
                  >
                    <Clock className="mr-2 h-4 w-4" />
                    {formData.time || "Select time"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className="w-auto border-slate-300 bg-white p-2"
                  align="start"
                >
                  <div className="grid max-h-48 grid-cols-3 gap-2 overflow-y-auto">
                    {timeSlots.map((time) => (
                      <Button
                        key={time}
                        variant="ghost"
                        className="text-slate-900 hover:bg-slate-100 hover:text-slate-950"
                        onClick={() => setFormData({ ...formData, time })}
                      >
                        {time}
                      </Button>
                    ))}
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <div className="flex flex-col gap-4 pt-4 sm:flex-row">
            <ActionButton
              variant="light"
              size="sm"
              onClick={onClose}
              className="sm:flex-1"
            >
              Cancel
            </ActionButton>
            <ActionButton
              type="submit"
              size="sm"
              disabled={isSubmitting}
              className="sm:flex-1"
            >
              {isSubmitting ? (
                <Loader2
                  aria-hidden="true"
                  className="size-4 animate-spin"
                />
              ) : (
                <Mail aria-hidden="true" className="size-4" />
              )}
              {isSubmitting ? "Sending..." : "Send Booking Request"}
            </ActionButton>
          </div>
        </form>
      </DialogContent>
    </Dialog>
    </>
  );
};

export default BookingForm;
