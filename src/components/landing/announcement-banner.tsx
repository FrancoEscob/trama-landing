"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "trama-announcement-dismissed";

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  return () => window.removeEventListener("storage", onStoreChange);
}

function getDismissedSnapshot() {
  try {
    return localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function getServerSnapshot() {
  return false;
}

export function AnnouncementBanner() {
  const storedDismissed = useSyncExternalStore(
    subscribe,
    getDismissedSnapshot,
    getServerSnapshot,
  );
  const [sessionDismissed, setSessionDismissed] = useState(false);
  const visible = !storedDismissed && !sessionDismissed;

  const dismiss = useCallback(() => {
    setSessionDismissed(true);
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* private mode / blocked storage */
    }
  }, []);

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Anuncio"
      className={cn(
        "relative border-b-2 border-border bg-yellow px-4 py-2.5",
        "text-center",
      )}
    >
      <p className="pr-10 text-sm font-medium text-ink sm:pr-0">
        <span className="label-ui mr-2 inline-block rounded-sm border-hard bg-pink px-1.5 py-0.5 text-[0.6rem] leading-none">
          Cupos
        </span>
        Diagnóstico operativo sin compromiso · cupos limitados este mes
      </p>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Cerrar anuncio"
        className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center border-hard bg-canvas shadow-neo-sm transition-all hover:translate-x-px hover:translate-y-px hover:shadow-none focus-visible:outline-none"
      >
        <X className="h-4 w-4" aria-hidden />
      </button>
    </div>
  );
}
