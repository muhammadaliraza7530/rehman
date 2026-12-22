import { Link } from "@tanstack/react-router";
import { Briefcase, Building2, Calculator, Check, Download, Home, Phone } from "lucide-react";
import { site } from "@/lib/site-data";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

declare global {
  interface Window {
    __deferredInstallPrompt?: BeforeInstallPromptEvent | null;
  }
}

/** Direct native install dialog only — no instructions popup, no waiting. */
export function installPrompt() {
  const promptEvent = window.__deferredInstallPrompt;
  if (!promptEvent) return;
  void promptEvent.prompt();
  void promptEvent.userChoice
    .then(() => {
      window.__deferredInstallPrompt = null;
    })
    .catch(() => {});
}

/** Install App strip above the header, icon centred with the text. */
export function InstallStrip() {
  return (
    <button
      type="button"
      onClick={installPrompt}
      aria-label="Install Rehman Construction app"
      className="web-only fixed inset-x-0 top-0 z-[60] flex h-10 w-full items-center justify-center gap-2 bg-primary text-sm font-extrabold uppercase tracking-wide text-primary-foreground shadow-lg transition hover:brightness-110"
    >
      <Download className="size-4" /> Install App
    </button>
  );
}

const APP_TABS = [
  { to: "/", label: "Home", Icon: Home },
  { to: "/services", label: "Services", Icon: Briefcase },
  { to: "/projects", label: "Projects", Icon: Building2 },
  { to: "/calculator", label: "Calculator", Icon: Calculator },
  { to: "/contact", label: "Contact", Icon: Phone },
] as const;

/** Installed-app-only chrome: compact app header + bottom tab menu. */
export function AppChrome() {
  return (
    <>
      <div className="app-only fixed inset-x-0 top-0 z-50 items-center justify-between border-b border-border bg-background/95 px-4 pb-2.5 pt-[max(0.625rem,env(safe-area-inset-top))] backdrop-blur-xl">
        <span className="flex items-center gap-2.5">
          <img src={site.logo} alt="Rehman Construction & Enterprises logo" width={224} height={224} className="size-10 object-contain" />
          <span className="text-base font-extrabold tracking-wide text-foreground">Rehman Construction</span>
        </span>
        <a href={`tel:${site.phoneTel}`} aria-label="Call Rehman Construction" className="grid size-10 place-items-center rounded-full bg-primary text-primary-foreground">
          <Phone className="size-5" />
        </a>
      </div>
      <nav className="app-only fixed inset-x-0 bottom-0 z-50 items-stretch justify-around border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl" aria-label="App menu">
        {APP_TABS.map(({ to, label, Icon }) => (
          <Link
            key={to}
            to={to}
            activeOptions={{ exact: to === "/" }}
            className="flex flex-1 flex-col items-center gap-0.5 py-2 text-[11px] font-bold text-muted-foreground"
            activeProps={{ className: "text-primary" }}
          >
            <Icon className="size-5" />
            {label}
          </Link>
        ))}
      </nav>
    </>
  );
}

/** Install Our App section with mobile mockup, before the footer. */
export function InstallOurApp() {
  return (
    <section className="web-only mx-auto max-w-6xl px-5 pb-16 pt-14 lg:px-8">
      <div className="grid items-center gap-10 overflow-hidden rounded-3xl border border-border bg-card px-6 py-10 shadow-[0_24px_60px_rgba(0,0,0,0.12)] md:grid-cols-2 md:px-12">
        <div className="mx-auto w-52 -rotate-6 rounded-[2.2rem] border-4 border-foreground/10 bg-background p-4 shadow-[0_24px_60px_rgba(0,0,0,0.18)] transition-transform duration-500 hover:rotate-0">
          <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-foreground/15" />
          <img src={site.logo} alt="Rehman Construction & Enterprises logo" width={224} height={224} className="mx-auto size-24 object-contain" />
          <p className="mt-3 text-center text-sm font-extrabold text-foreground">Rehman Construction</p>
          <p className="text-center text-[11px] text-muted-foreground">{site.tagline}</p>
          <div className="mx-auto mt-4 space-y-2">
            <div className="h-2 rounded-full bg-foreground/10" />
            <div className="h-2 w-3/4 rounded-full bg-foreground/10" />
          </div>
          <button type="button" onClick={installPrompt} className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-primary py-2.5 text-xs font-extrabold uppercase tracking-wide text-primary-foreground">
            <Download className="size-3.5" /> Install App
          </button>
        </div>
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-primary">Install Our App</p>
          <h2 className="mt-2 text-3xl font-extrabold text-foreground md:text-4xl">Your Shortcut to Rehman Construction</h2>
          <ul className="mt-5 space-y-2.5 text-sm text-muted-foreground">
            {[
              "One tap to our services, projects and cost calculator",
              "WhatsApp par foran rabta karein",
              "Home screen se seedha app khule, browser ki zaroorat nahi",
            ].map((x) => (
              <li key={x} className="flex gap-2">
                <Check className="size-5 shrink-0 text-primary" />
                {x}
              </li>
            ))}
          </ul>
          <button type="button" onClick={installPrompt} className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-extrabold uppercase tracking-wide text-primary-foreground transition hover:-translate-y-0.5">
            <Download className="size-4" /> Get The App
          </button>
        </div>
      </div>
    </section>
  );
}
