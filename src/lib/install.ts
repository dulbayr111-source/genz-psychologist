import { useSyncExternalStore } from "react";

type InstallPrompt = Event & { prompt: () => Promise<{ outcome: "accepted" | "dismissed" }> };
let promptEvent: InstallPrompt | null = null;
let installed = false;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach(listener => listener());
const subscribe = (listener: () => void) => { listeners.add(listener); return () => { listeners.delete(listener); }; };

const agent = navigator.userAgent;
export const framed = window.self !== window.top;
export const standalone = matchMedia("(display-mode: standalone)").matches || (navigator as { standalone?: boolean }).standalone === true;
// Шинэ iPad өөрийгөө Mac гэж танилцуулдаг тул мэдрэгч дэлгэцээр нь ялгана.
const ios = /iPhone|iPad|iPod/.test(agent) || (/Macintosh/.test(agent) && navigator.maxTouchPoints > 1);
export const platform = ios ? "ios" : /Android/.test(agent) ? "android" : "desktop";
// Facebook, Messenger, Instagram доторх хөтөч апп суулгаж чаддаггүй.
export const inAppBrowser = /FBAN|FBAV|FB_IAB|Instagram/.test(agent);

export function startInstall() {
  addEventListener("beforeinstallprompt", event => { event.preventDefault(); promptEvent = event as InstallPrompt; notify(); });
  addEventListener("appinstalled", () => { promptEvent = null; installed = true; notify(); });
  if (import.meta.env.PROD && !framed && "serviceWorker" in navigator) addEventListener("load", () => { navigator.serviceWorker.register("./sw.js").catch(() => {}); });
}

export const useInstall = () => ({ ready: useSyncExternalStore(subscribe, () => promptEvent !== null), installed: useSyncExternalStore(subscribe, () => installed) });

export async function install() {
  const event = promptEvent;
  if (!event) return;
  promptEvent = null;
  await event.prompt();
  notify();
}
