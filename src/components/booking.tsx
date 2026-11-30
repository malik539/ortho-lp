"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { CTA_LABEL } from "@/lib/content";
import { captureAttribution, track } from "@/lib/tracking";
import { CalendarCheck } from "lucide-react";
import { ArrowRight, Cross } from "./icons";
import { LeadForm } from "./lead-form";

type Booking = {
  /** Opens the booking dialog. `location` names the button that was pressed. */
  open: (location: string) => void;
  isOpen: boolean;
};

const BookingContext = createContext<Booking>({ open: () => {}, isOpen: false });

export const useBooking = () => useContext(BookingContext);

/**
 * Owns the single booking dialog that every CTA on the page opens, and
 * captures ad attribution once on load.
 */
export function BookingProvider({ children }: { children: React.ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  // The form mounts on first open and then stays mounted, so progress
  // survives an accidental close.
  const [origin, setOrigin] = useState<string | null>(null);

  useEffect(() => {
    captureAttribution();
  }, []);

  const open = useCallback((location: string) => {
    setOrigin((current) => current ?? location);
    setIsOpen(true);
    dialogRef.current?.showModal();
    track("CTAClick", { cta_location: location });
  }, []);

  return (
    <BookingContext.Provider value={{ open, isOpen }}>
      {children}
      <dialog
        ref={dialogRef}
        aria-labelledby="booking-title"
        onClose={() => setIsOpen(false)}
        onClick={(event) => {
          // A click on the dialog element itself is a click on the backdrop.
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        // Wheel events inside the dialog scroll it natively instead of the page.
        data-lenis-prevent
        className="m-0 mt-auto max-h-[100dvh] w-full max-w-none overflow-y-auto rounded-t-3xl bg-white p-0 text-ink shadow-lift sm:m-auto sm:max-w-[30rem] sm:rounded-3xl"
      >
        <div className="relative flex items-center gap-3.5 overflow-hidden bg-ink px-5 py-4 text-white sm:px-7 sm:py-5">
          <div
            aria-hidden
            className="absolute -top-16 right-6 size-44 rounded-full bg-brand/60 blur-3xl"
          />
          <span className="relative grid size-11 shrink-0 place-items-center rounded-xl bg-cta text-cta-ink">
            <CalendarCheck className="size-5.5" strokeWidth={2.25} />
          </span>
          <div className="relative flex-1">
            <h2 id="booking-title" className="text-xl leading-tight font-bold sm:text-[1.375rem]">
              Book your strategy call
            </h2>
            <p className="mt-0.5 text-sm text-white/70">
              Bring your current CPA. We’ll show you what we’d look at first.
            </p>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={() => dialogRef.current?.close()}
            className="relative -mr-2 grid size-10 shrink-0 cursor-pointer place-items-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
          >
            <Cross />
          </button>
        </div>
        <div className="p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-7">
          {origin && <LeadForm location={`dialog:${origin}`} />}
        </div>
      </dialog>
    </BookingContext.Provider>
  );
}

export function CtaButton({
  location,
  label = CTA_LABEL,
  className = "",
}: {
  location: string;
  label?: string;
  className?: string;
}) {
  const { open } = useBooking();
  return (
    <button type="button" onClick={() => open(location)} className={`btn-cta ${className}`}>
      {label}
      <ArrowRight />
    </button>
  );
}
