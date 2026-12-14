"use client";

import { useEffect, useState } from "react";
import { Download, X } from "lucide-react";

type InstallEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

export function InstallApp() {
  const [installEvent, setInstallEvent] = useState<InstallEvent | null>(null);
  const [isIos, setIsIos] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(console.error);
    }

    const installed = window.matchMedia("(display-mode: standalone)").matches;
    if (installed || localStorage.getItem("install-dismissed")) return;

    // iPhone has no install prompt, so show instructions instead
    if (/iphone|ipad|ipod/i.test(navigator.userAgent)) {
      setIsIos(true);
      setVisible(true);
    }

    const onPrompt = (e: Event) => {
      e.preventDefault();
      setInstallEvent(e as InstallEvent);
      setVisible(true);
    };
    const onInstalled = () => setVisible(false);

    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (!visible) return null;

  const dismiss = () => {
    localStorage.setItem("install-dismissed", "1");
    setVisible(false);
  };

  const install = async () => {
    if (!installEvent) return;
    await installEvent.prompt();
    await installEvent.userChoice;
    setVisible(false);
  };

  return (
    <div className="fixed inset-x-3 bottom-3 z-50 mx-auto flex max-w-md items-center gap-3 rounded-2xl border border-border bg-background p-3 text-foreground shadow-xl">
      <Download aria-hidden className="h-6 w-6 shrink-0 text-primary" />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-bold">Get the Mega Dealers app</p>
        <p className="text-xs text-muted-foreground">
          {isIos ? "Tap Share, then “Add to Home Screen”." : "Shop faster from your home screen."}
        </p>
      </div>
      {!isIos && (
        <button type="button" onClick={install} className="rounded-full bg-primary px-4 py-2 text-xs font-bold text-primary-foreground">
          Install
        </button>
      )}
      <button type="button" onClick={dismiss} aria-label="Close" className="p-1 text-muted-foreground">
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}