"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";
import {
  detectUserAmazonRegion,
  REGION_EVENT,
  type AmazonRegion,
} from "@/lib/amazon";
import { formatFetchedAtEs } from "@/lib/amazon-creators-client";

interface ChatRecommendedProduct {
  id?: string;
  asin?: string | null;
  title: string;
  badge?: string | null;
  spec?: string | null;
  reason?: string | null;
  url: string;
  image_url?: string | null;
  live?: boolean;
  price_display?: string | null;
  list_price_display?: string | null;
  savings_percentage?: number | null;
  in_stock?: boolean | null;
  is_out_of_stock?: boolean;
  fetched_at?: string | null;
  region?: AmazonRegion;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  recommended_products?: ChatRecommendedProduct[];
  region?: AmazonRegion;
}

const DEFAULT_WELCOME =
  "¡Hola! Soy el asesor experto de MiHamaca.top. Cuéntame el espacio que tienes (jardín, terraza, balcón, dormitorio o camping), cuántos kilos debe soportar o qué tipo de hamaca buscas y te ayudo con medidas exactas de anclaje y modelos reales en Amazon.";

const INITIAL_SUGGESTIONS = [
  "¿Qué hamaca con soporte recomiendas para una terraza de 3 metros?",
  "¿Vivere UHSDO9 o Songmics GDC102 con soporte metálico?",
  "¿A qué altura y distancia debo colgar una hamaca de 3,5 metros?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: DEFAULT_WELCOME },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("mihamaca-visitor");
  const [region, setRegion] = useState<AmazonRegion>("ES");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") setRegion(custom.detail);
    };
    window.addEventListener(REGION_EVENT, onRegion);

    try {
      let vid = localStorage.getItem("mihamaca_visitor_id");
      if (!vid) {
        vid = `mhm-${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem("mihamaca_visitor_id", vid);
      }
      setVisitorId(vid);
      const savedSid = localStorage.getItem("mihamaca_session_id");
      if (savedSid) setSessionId(savedSid);
    } catch {
      // ignore
    }

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages([{ role: "assistant", content: d.config.welcome_message }]);
        }
      })
      .catch(() => {});

    const onOpenEvent = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom?.detail?.prompt) setInput(custom.detail.prompt);
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    return () => {
      window.removeEventListener(REGION_EVENT, onRegion);
      window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    const activeRegion = detectUserAmazonRegion();
    setRegion(activeRegion);

    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url: window.location.href,
          region: activeRegion,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) {
          setSessionId(data.session_id);
          try {
            localStorage.setItem("mihamaca_session_id", data.session_id);
          } catch {
            // ignore
          }
        }
        const recs: ChatRecommendedProduct[] = Array.isArray(data.recommended_products)
          ? data.recommended_products
          : [];
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: data.reply,
            recommended_products: recs,
            region: activeRegion,
          },
        ]);
        if (Array.isArray(data.suggested_options) && data.suggested_options.length > 0) {
          setSuggestions(data.suggested_options);
        }
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "No pude responder en este instante. Prueba de nuevo en unos segundos o usa nuestro Selector Interactivo en MiHamaca.top/selector-de-hamacas/.",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Error temporal de conexión. Mientras tanto, calcula el espacio, altura de anclaje y modelo ideal en MiHamaca.top/selector-de-hamacas/.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
      {open && (
        <div className="mb-3 flex h-[540px] w-[calc(100vw-2rem)] max-w-[405px] flex-col overflow-hidden rounded-[1.5rem] border border-[#100d0c]/15 bg-[#ece0d8] shadow-2xl">
          <div className="flex items-center justify-between bg-[#100d0c] px-4 py-3.5 text-[#ece0d8]">
            <div>
              <p className="text-sm font-black tracking-tight text-white">
                Asesor de Hamacas · MiHamaca.top
              </p>
              <p className="text-[11px] text-[#ece0d8]/70">
                Medidas, anclajes y modelos Amazon ({region === "ES" ? "España" : "USA / Latam"})
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-sm font-bold text-white hover:bg-[#c8101a]"
              aria-label="Cerrar chat"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-white/75 p-4 text-sm">
            {messages.map((m, idx) => {
              const msgRegion = m.region || region;
              const products = m.recommended_products || [];
              const liveTimestamp =
                msgRegion === "ES"
                  ? products.find((p) => p.live && p.price_display && p.fetched_at)?.fetched_at
                  : null;
              const formattedTs = formatFetchedAtEs(liveTimestamp);

              return (
                <div key={idx} className="space-y-2">
                  <div
                    className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                        m.role === "user"
                          ? "bg-[#100d0c] text-[#ece0d8]"
                          : "border border-[#100d0c]/10 bg-white text-[#100d0c]"
                      }`}
                    >
                      {m.content}
                    </div>
                  </div>

                  {/* Visual Amazon Product Cards (Strict Hybrid Mode) */}
                  {m.role === "assistant" && products.length > 0 && (
                    <div className="space-y-2 pl-1">
                      {products.map((prod, pIdx) => {
                        const isLiveES = Boolean(
                          msgRegion === "ES" && prod.live === true && prod.price_display
                        );
                        return (
                          <div
                            key={(prod.asin || prod.title) + pIdx}
                            className="rounded-xl border border-[#100d0c]/12 bg-white p-2.5 shadow-xs"
                          >
                            <div className="flex items-start gap-2.5">
                              {prod.image_url && (
                                <a
                                  href={prod.url}
                                  target="_blank"
                                  rel="nofollow sponsored noopener noreferrer"
                                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg border border-[#100d0c]/10 bg-white p-1"
                                >
                                  <img
                                    src={prod.image_url}
                                    alt={prod.title}
                                    loading="lazy"
                                    onError={(e) => {
                                      const parent = e.currentTarget.parentElement;
                                      if (parent) parent.style.display = "none";
                                    }}
                                    className="max-h-full max-w-full object-contain"
                                  />
                                </a>
                              )}

                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-1">
                                  {prod.badge && (
                                    <span className="inline-flex rounded-full bg-[#c8101a]/10 px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-[#c8101a]">
                                      {prod.badge}
                                    </span>
                                  )}
                                  {isLiveES && prod.in_stock && !prod.is_out_of_stock && (
                                    <span className="inline-flex rounded-full bg-[#e9f7ef] px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#1f5f3b]">
                                      ✓ En stock
                                    </span>
                                  )}
                                  {msgRegion === "ES" && prod.live && prod.is_out_of_stock && (
                                    <span className="inline-flex rounded-full bg-amber-100 px-1.5 py-0.5 font-mono text-[9px] font-bold text-amber-900">
                                      Sin stock
                                    </span>
                                  )}
                                </div>

                                <p className="mt-1 line-clamp-2 text-xs font-black leading-snug text-[#100d0c]">
                                  {prod.title}
                                </p>

                                {prod.spec && (
                                  <p className="mt-0.5 font-mono text-[10px] text-[#7a4a00]">
                                    {prod.spec}
                                  </p>
                                )}

                                {/* Strict Hybrid Mode: EUR price ONLY when ES && live && price_display */}
                                {isLiveES && (
                                  <div className="mt-1 flex flex-wrap items-baseline gap-1.5">
                                    <span className="font-mono text-sm font-black text-[#100d0c]">
                                      {prod.price_display}
                                    </span>
                                    {prod.list_price_display &&
                                      prod.list_price_display !== prod.price_display && (
                                        <span className="font-mono text-[10px] text-[#100d0c]/45 line-through">
                                          {prod.list_price_display}
                                        </span>
                                      )}
                                    {typeof prod.savings_percentage === "number" &&
                                      prod.savings_percentage > 0 && (
                                        <span className="rounded-full bg-[#1f5f3b] px-1.5 py-0.5 font-mono text-[9px] font-bold text-white">
                                          -{prod.savings_percentage}%
                                        </span>
                                      )}
                                  </div>
                                )}

                                <div className="mt-2">
                                  <a
                                    href={prod.url}
                                    target="_blank"
                                    rel="nofollow sponsored noopener noreferrer"
                                    className="inline-flex items-center gap-1 rounded-full bg-[#c8101a] px-3 py-1 text-[11px] font-black text-white transition-colors hover:bg-[#a90c15]"
                                  >
                                    <span>
                                      {msgRegion === "ES"
                                        ? "Ver en Amazon.es"
                                        : "Ver en Amazon"}
                                    </span>
                                    <span aria-hidden="true">↗</span>
                                  </a>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                      {formattedTs && (
                        <p className="px-1 text-[10px] text-[#100d0c]/55">
                          Precios de Amazon.es comprobados el {formattedTs}. Sujetos a cambios.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-[#100d0c]/10 bg-white px-3.5 py-2 text-xs font-bold text-[#100d0c]/60">
                  Calculando recomendación y ofertas...
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {suggestions.length > 0 && messages.length <= 2 && (
            <div className="flex flex-wrap gap-1.5 border-t border-[#100d0c]/10 bg-[#ece0d8]/80 px-3 py-2">
              {suggestions.slice(0, 3).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendMessage(s)}
                  className="rounded-full border border-[#100d0c]/15 bg-white px-2.5 py-1 text-left text-[11px] font-bold text-[#100d0c] transition-colors hover:border-[#c8101a] hover:text-[#c8101a]"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#100d0c]/12 bg-[#ece0d8] p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Escribe tu espacio, peso o duda..."
              className="flex-1 rounded-full border border-[#100d0c]/20 bg-white px-4 py-2 text-sm text-[#100d0c] outline-none focus:border-[#c8101a]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="inline-flex h-10 items-center justify-center rounded-full bg-[#c8101a] px-4 text-xs font-black text-white transition-colors hover:bg-[#a90c15] disabled:opacity-50"
            >
              Enviar
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#100d0c] px-5 py-3 text-sm font-black text-[#ece0d8] shadow-xl ring-2 ring-[#c8101a] transition-transform duration-300 hover:scale-105 hover:bg-[#c8101a]"
        aria-label="Abrir asesor online de MiHamaca.top"
      >
        <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#4ade80]" />
        <span>{open ? "Cerrar chat" : "Asesor de Hamacas"}</span>
      </button>
    </div>
  );
}
