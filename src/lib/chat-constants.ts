export const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/mihamaca-chat";

export const OPEN_CHAT_EVENT = "mihamaca-open-chat";

export function openChat(prompt?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(OPEN_CHAT_EVENT, { detail: { prompt } }));
}

export function scrollToSelector() {
  if (typeof window === "undefined") return;
  const el = document.getElementById("selector");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    window.location.href = "/selector-de-hamacas/";
  }
}
