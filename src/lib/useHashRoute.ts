import { useSyncExternalStore } from "react";

function subscribe(callback: () => void) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}

function getRoute() {
  return window.location.hash.slice(1).replace(/\/+$/, "") || "/modulos";
}

export function useHashRoute() {
  return useSyncExternalStore(subscribe, getRoute);
}
