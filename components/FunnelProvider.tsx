"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useRef,
} from "react";
import { PROJECT_TYPES, GENRES, BUDGETS } from "@/lib/data";

type FunnelContextValue = { open: () => void };
const FunnelContext = createContext<FunnelContextValue | null>(null);

export function useFunnel() {
  const ctx = useContext(FunnelContext);
  if (!ctx) throw new Error("useFunnel must be used within FunnelProvider");
  return ctx;
}

type Form = {
  projectType: string;
  genre: string;
  name: string;
  email: string;
  links: string;
  budget: string;
};

const EMPTY: Form = {
  projectType: "",
  genre: "",
  name: "",
  email: "",
  links: "",
  budget: "",
};

const CALENDLY = process.env.NEXT_PUBLIC_CALENDLY_URL;

export function FunnelProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  return (
    <FunnelContext.Provider value={{ open }}>
      {children}
      {isOpen && <FunnelModal onClose={close} />}
    </FunnelContext.Provider>
  );
}

function FunnelModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(0); // 0,1,2 = questions; 3 = calendar
  const [form, setForm] = useState<Form>(EMPTY);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const set = (patch: Partial<Form>) => setForm((f) => ({ ...f, ...patch }));

  // Lock scroll + Esc to close + initial focus
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    dialogRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const submit = async () => {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setStep(3);
    } catch {
      setError("Something went wrong. Try again, or DM me on Instagram.");
    } finally {
      setSubmitting(false);
    }
  };

  const detailsValid = form.name.trim() && /\S+@\S+\.\S+/.test(form.email);

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label="Book a discovery call"
        ref={dialogRef}
        tabIndex={-1}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>

        {step < 3 && (
          <div className="modal-progress">
            <span className="mono-label">
              {String(step + 1).padStart(2, "0")} / 03
            </span>
            <div className="progress-track" aria-hidden>
              <div
                className="progress-fill"
                style={{ width: `${((step + 1) / 3) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Step 1 — project */}
        {step === 0 && (
          <div className="step">
            <h3 className="step-q">What are you making?</h3>
            <p className="step-sub">So I know the scale of the project.</p>
            <div className="chips">
              {PROJECT_TYPES.map((t) => (
                <button
                  key={t}
                  className={`chip ${form.projectType === t ? "chip--on" : ""}`}
                  onClick={() => {
                    set({ projectType: t });
                    setStep(1);
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2 — genre */}
        {step === 1 && (
          <div className="step">
            <h3 className="step-q">What&apos;s the sound?</h3>
            <p className="step-sub">Pick the closest — we&apos;ll get specific on the call.</p>
            <div className="chips">
              {GENRES.map((g) => (
                <button
                  key={g}
                  className={`chip ${form.genre === g ? "chip--on" : ""}`}
                  onClick={() => {
                    set({ genre: g });
                    setStep(2);
                  }}
                >
                  {g}
                </button>
              ))}
            </div>
            <button className="step-back" onClick={() => setStep(0)}>
              ← Back
            </button>
          </div>
        )}

        {/* Step 3 — details */}
        {step === 2 && (
          <div className="step">
            <h3 className="step-q">Where can I hear you?</h3>
            <p className="step-sub">Then pick a time — the call is free, 30 minutes.</p>
            <div className="fields">
              <label className="field">
                <span>Name</span>
                <input
                  value={form.name}
                  onChange={(e) => set({ name: e.target.value })}
                  placeholder="Your name"
                  autoFocus
                />
              </label>
              <label className="field">
                <span>Email</span>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => set({ email: e.target.value })}
                  placeholder="you@email.com"
                />
              </label>
              <label className="field">
                <span>Links to your music</span>
                <input
                  value={form.links}
                  onChange={(e) => set({ links: e.target.value })}
                  placeholder="Spotify, Instagram, YouTube…"
                />
              </label>
              <div className="field">
                <span>Budget (optional)</span>
                <div className="chips chips--sm">
                  {BUDGETS.map((b) => (
                    <button
                      key={b}
                      className={`chip chip--sm ${form.budget === b ? "chip--on" : ""}`}
                      onClick={() => set({ budget: form.budget === b ? "" : b })}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            {error && <p className="step-error">{error}</p>}
            <div className="step-actions">
              <button className="step-back" onClick={() => setStep(1)}>
                ← Back
              </button>
              <button
                className="btn btn--primary"
                disabled={!detailsValid || submitting}
                onClick={submit}
              >
                {submitting ? "One sec…" : "See available times →"}
              </button>
            </div>
          </div>
        )}

        {/* Step 4 — calendar */}
        {step === 3 && (
          <div className="step step--calendar">
            <span className="mono-label ember">06:00 · first light</span>
            <h3 className="step-q">Last thing — pick your time.</h3>
            <p className="step-sub">
              Got your details, {form.name.split(" ")[0] || "friend"}. Grab a slot and
              we&apos;ll talk.
            </p>
            {CALENDLY ? (
              <iframe
                className="calendly"
                src={CALENDLY}
                title="Schedule a discovery call"
              />
            ) : (
              <div className="calendly-placeholder">
                <span className="mono-label">calendar embeds here</span>
                <p>
                  Your Calendly scheduler drops in on the final setup step. For now, your
                  details are in — I&apos;ll reach out to lock a time.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
