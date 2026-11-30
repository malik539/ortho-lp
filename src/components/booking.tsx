"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { CTA_LABEL } from "@/lib/content";
import { captureAttribution, track } from "@/lib/tracking";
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
        className="m-0 mt-auto max-h-[100dvh] w-full max-w-none overflow-y-auto rounded-t-2xl bg-white p-0 text-ink backdrop:bg-ink/60 sm:m-auto sm:max-w-[30rem] sm:rounded-2xl"
      >
        <div className="p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-7">
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <h2 id="booking-title" className="text-2xl font-bold leading-tight">
                Book your strategy call
              </h2>
              <p className="mt-1 text-[0.9375rem] text-muted">
                Bring your current CPA. We’ll show you what we’d look at first.
              </p>
            </div>
            <button
              type="button"
              aria-label="Close"
              onClick={() => dialogRef.current?.close()}
              className="-mr-2 -mt-1 grid size-10 shrink-0 cursor-pointer place-items-center rounded-full text-muted hover:bg-paper hover:text-ink"
            >
              <Cross />
            </button>
          </div>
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
