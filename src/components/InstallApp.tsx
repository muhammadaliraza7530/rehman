import { useEffect, useState } from "react";
import { Download, X } from "lucide-react";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

declare global {
  interface Window {
    __deferredInstallPrompt?: BeforeInstallPromptEvent | null;
  }
}

export function InstallApp() {
  const [dismissed, setDismissed] = useState(false);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
    if (standalone) setInstalled(true);

    const onInstalled = () => setInstalled(true);
    window.addEventListener("appinstalled", onInstalled);
    return () => window.removeEventListener("appinstalled", onInstalled);
  }, []);

  if (dismissed || installed) return null;

  const handleInstall = async () => {
    // Direct native install dialog only — no instructions popup.
    let promptEvent = window.__deferredInstallPrompt;
    if (!promptEvent) {
      promptEvent = await new Promise<BeforeInstallPromptEvent | null>((resolve) => {
        const timer = window.setTimeout(() => resolve(null), 3000);
        const handler = (e: Event) => {
          window.clearTimeout(timer);
          resolve(e as BeforeInstallPromptEvent);
        };
        window.addEventListener("beforeinstallprompt", handler, { once: true });
      });
    }
    if (!promptEvent) return;
    await promptEvent.prompt();
    const choice = await promptEvent.userChoice;
    if (choice.outcome === "accepted") setInstalled(true);
    window.__deferredInstallPrompt = null;
  };

  return (
    <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2">
      <div className="flex items-center gap-1 rounded-full border border-white/25 bg-black/85 py-1.5 pl-4 pr-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur">
        <button
          type="button"
          onClick={handleInstall}
          className="inline-flex items-center gap-2 text-sm font-bold text-white"
          aria-label="Install Rehman Construction app"
        >
          <Download className="size-4" /> Install App
        </button>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss install app"
          className="grid size-7 place-items-center rounded-full text-white/70 transition-colors hover:text-white"
        >
          <X className="size-3.5" />
        </button>
      </div>
    </div>
  );
}
