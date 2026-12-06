import { createContext, useContext, useRef, useState, type ReactNode, type FormEvent } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { useLocation, useRouter } from "@tanstack/react-router";
import { ArrowUpRight, MessageCircle, Phone, X } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { CONSULTATION_CONTACTS, CONSULTATION_SERVICES, createConsultationUrl, shouldUseConsultationSheet } from "@/lib/consultation";

declare module "@tanstack/react-router" {
  interface HistoryState {
    consultationOpen?: boolean;
  }
}

const ConsultationContext = createContext<(service?: string) => void>(() => {});

export function ConsultationButton({ service, onClick, ...props }: ButtonProps & { service?: string }) {
  const open = useContext(ConsultationContext);
  return <Button variant="site" size="site" type="button" {...props} onClick={(event) => {
    onClick?.(event);
    if (!event.defaultPrevented) open(service);
  }} />;
}

export function ConsultationProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const isOpen = useLocation({ select: (location) => location.state.consultationOpen === true });
  const [service, setService] = useState("");
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [details, setDetails] = useState("");
  const [handoffUrl, setHandoffUrl] = useState<string | null>(null);
  const [error, setError] = useState("");
  const opener = useRef<HTMLElement | null>(null);
  const content = useRef<HTMLDivElement | null>(null);

  function open(selectedService = "") {
    if (!shouldUseConsultationSheet(window.innerWidth, window.matchMedia("(pointer: coarse)").matches)) {
      void router.navigate({ to: "/contact" });
      return;
    }
    if (isOpen) return;
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setService(selectedService);
    setError("");
    setHandoffUrl(null);
    // A same-page history entry lets Android/browser Back dismiss only the sheet.
    void router.navigate({
      href: router.history.location.href,
      state: (previous) => ({ ...previous, consultationOpen: true }),
      resetScroll: false,
    });
  }

  function close() {
    if (router.history.location.state.consultationOpen) router.history.back();
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const url = createConsultationUrl(name, service, location, details);
    if (!url) {
      setError(service === "Other" && !details.trim()
        ? "Please specify what you would like to discuss."
        : "Please enter your name, select a service and enter your project location.");
      return;
    }
    setError("");
    setHandoffUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const fieldClass = "mt-2 h-12 w-full rounded-lg border border-hairline bg-surface px-3 text-base text-ink focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary";

  return (
    <ConsultationContext.Provider value={open}>
      {children}
      <Dialog.Root open={isOpen} onOpenChange={(nextOpen) => { if (!nextOpen) close(); }}>
        <Dialog.Portal>
          <Dialog.Overlay className="consultation-overlay fixed inset-0 z-[60] bg-inverse/45 backdrop-blur-sm" />
          <Dialog.Content ref={content} className="consultation-panel fixed inset-x-0 bottom-0 z-[61] mx-auto flex w-full max-w-[600px] max-h-[100dvh] flex-col rounded-t-2xl bg-background text-ink shadow-elevated"
            onOpenAutoFocus={(event) => {
              event.preventDefault();
              content.current?.focus();
            }}
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              opener.current?.focus();
            }}>
            <div aria-hidden className="mx-auto mt-3 h-1 w-9 shrink-0 rounded-full bg-hairline" />
            <div className="flex items-start justify-between gap-4 px-6 pb-4 pt-5 md:px-9 md:pt-10">
              <div>
                <div className="eyebrow">Modern Edge</div>
                <Dialog.Title className="mt-3 font-display text-3xl font-light tracking-normal">Let’s discuss your project.</Dialog.Title>
              </div>
              <Dialog.Close asChild>
                <Button variant="ghost" size="icon" className="shrink-0 text-ink-muted" aria-label="Close consultation" title="Close consultation"><X aria-hidden /></Button>
              </Dialog.Close>
            </div>
            <div className="min-h-0 overflow-y-auto overscroll-contain px-6 pb-6 md:px-9 md:pb-10 consultation-scroll">
              <Dialog.Description className="text-sm leading-relaxed text-ink-muted">Consultations, valuations and project inquiries.</Dialog.Description>
              <form onSubmit={submit} className="mt-6 space-y-5">
                <div>
                  <label htmlFor="consultation-name" className="text-sm font-medium">Your name</label>
                  <input id="consultation-name" name="name" autoComplete="name" required maxLength={100} value={name} onChange={(event) => { setName(event.target.value); setHandoffUrl(null); }} className={fieldClass} />
                </div>
                <div>
                  <label htmlFor="consultation-service" className="text-sm font-medium">Service needed</label>
                  <select id="consultation-service" name="service" required value={service} onChange={(event) => { setService(event.target.value); setError(""); setHandoffUrl(null); }} className={fieldClass}>
                    <option value="" disabled>Select a service</option>
                    {CONSULTATION_SERVICES.map((item) => <option key={item} value={item}>{item}</option>)}
                  </select>
                </div>
                {service === "Other" && (
                  <div className="animate-in fade-in slide-in-from-top-1 duration-200 motion-reduce:animate-none">
                    <label htmlFor="consultation-details" className="text-sm font-medium">Specify your inquiry</label>
                    <Textarea id="consultation-details" name="details" required maxLength={500} rows={3} placeholder="What would you like help with?" value={details} onChange={(event) => { setDetails(event.target.value); setError(""); setHandoffUrl(null); }} className="mt-2 min-h-24 resize-y border-hairline bg-surface text-base text-ink shadow-none focus-visible:ring-primary md:text-base" />
                  </div>
                )}
                <div>
                  <label htmlFor="consultation-location" className="text-sm font-medium">Project location</label>
                  <input id="consultation-location" name="location" required maxLength={150} placeholder="City or municipality" autoComplete="address-level2" value={location} onChange={(event) => { setLocation(event.target.value); setHandoffUrl(null); }} className={fieldClass} />
                </div>
                {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
                <div className="pt-1">
                  <Button type="submit" className="h-12 w-full rounded-full"><MessageCircle aria-hidden />Continue to WhatsApp<ArrowUpRight aria-hidden /></Button>
                  <p className="mt-3 text-xs leading-relaxed text-ink-muted">Your message opens in WhatsApp. Tap Send there to contact our team.</p>
                </div>
                {handoffUrl && <p role="status" className="text-sm leading-relaxed text-ink-muted">Your message is ready. If WhatsApp didn’t open, <a className="text-primary underline underline-offset-4" href={handoffUrl} target="_blank" rel="noopener noreferrer">open your message</a>.</p>}
              </form>
              <div className="mt-6 border-t border-hairline pt-5 text-sm">
                <p className="text-ink-muted">Prefer a direct call?</p>
                <div className="mt-2 flex flex-col items-start">
                  {CONSULTATION_CONTACTS.map((contact) => <a key={contact.phone} href={`tel:${contact.phone}`} className="inline-flex min-h-10 items-center gap-2 text-ink hover:text-primary"><Phone size={14} aria-hidden />{contact.name} · {contact.display}</a>)}
                </div>
              </div>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </ConsultationContext.Provider>
  );
}