import { useSyncExternalStore } from "react";

const key = "cookie-notice";
const listeners = new Set<() => void>();

const subscribe = (notify: () => void) => {
  listeners.add(notify);
  return () => listeners.delete(notify);
};

const accept = () => {
  localStorage.setItem(key, "1");
  listeners.forEach((notify) => notify());
};

export const useCookieNotice = () => ({
  visible: useSyncExternalStore(subscribe, () => !localStorage.getItem(key), () => false),
  accept,
});
