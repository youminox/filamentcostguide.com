"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT, trackClick } from "@/lib/client-constants";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";

interface RecommendedArticle {
  slug: string;
  title: string;
  category: string;
  category_name?: string;
  url: string;
}

interface RecommendedProduct {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  urlUS: string;
  urlES?: string;
}

interface ChatMsg {
  id: string;
  role: "user" | "assistant";
  text: string;
  options?: string[];
  articles?: RecommendedArticle[];
  products?: RecommendedProduct[];
}

const DEFAULT_WELCOME =
  "Hi! 👋 I am the FilamentCostGuide.com AI 3D Print Pricing Advisor (fast mini model). Share your filament weight in grams, spool price, print time, finishing labor, or failure rate—I will calculate your production cost, suggested retail price, and recommend matching PLA/PETG filaments, dryers, nozzles, and finishing tools.";

const INITIAL_CHIPS = [
  "Price a 140g PLA print (5h, 15m sanding)",
  "PLA vs PETG margin for custom brackets",
  "Best 4-spool filament dryer for a print farm",
  "How much should I add for Etsy fees & failures?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("web");
  const [region, setRegion] = useState<AmazonStoreRegion>("US");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    let vid = window.localStorage.getItem("fcg_visitor_id");
    if (!vid) {
      vid = `fcg_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36)}`;
      window.localStorage.setItem("fcg_visitor_id", vid);
    }
    setVisitorId(vid);
    const savedSid = window.localStorage.getItem("fcg_chat_session_id");
    if (savedSid) setSessionId(savedSid);

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((cfg) => {
        if (cfg.is_enabled === false) setEnabled(false);
        setMessages([
          {
            id: "welcome",
            role: "assistant",
            text: cfg.welcome_message || DEFAULT_WELCOME,
            options: INITIAL_CHIPS,
          },
        ]);
      })
      .catch(() => {
        setMessages([
          {
            id: "welcome",
            role: "assistant",
            text: DEFAULT_WELCOME,
            options: INITIAL_CHIPS,
          },
        ]);
      });

    const onOpen = (ev: Event) => {
      setOpen(true);
      const custom = ev as CustomEvent<{ prompt?: string }>;
      if (custom.detail?.prompt) {
        setInput(custom.detail.prompt);
      }
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpen);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, open]);

  const sendText = async (text: string) => {
    const clean = text.trim();
    if (!clean || loading) return;
    setInput("");
    setMessages((prev) => [...prev, { id: `u_${Date.now()}`, role: "user", text: clean }]);
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          session_id: sessionId,
          visitor_id: visitorId,
          page_url: window.location.href,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data.session_id && data.session_id !== sessionId) {
        setSessionId(data.session_id);
        window.localStorage.setItem("fcg_chat_session_id", data.session_id);
      }
      setMessages((prev) => [
        ...prev,
        {
          id: `a_${Date.now()}`,
          role: "assistant",
          text:
            data.reply ||
            "Share your print weight in grams, spool price, print hours, and finishing minutes for an exact quote.",
          options: Array.isArray(data.suggested_options) ? data.suggested_options : undefined,
          articles: Array.isArray(data.recommended_articles) ? data.recommended_articles : undefined,
          products: Array.isArray(data.recommended_products) ? data.recommended_products : undefined,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e_${Date.now()}`,
          role: "assistant",
          text: "Connection hiccup—please try again or use the live 3D Print Cost Calculator on the home page.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendText(input);
  };

  if (!enabled) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end">
      {open && (
        <div
          role="dialog"
          aria-label="3D Print Pricing AI Chat"
          className="mb-3 flex h-[520px] w-[min(390px,calc(100vw-24px))] flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
        >
          <div className="flex items-center justify-between bg-[#0b1324] px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-orange-500 font-display text-xs font-black">
                AI
              </span>
              <div>
                <p className="font-display text-sm font-bold leading-tight">3D Print Pricing Advisor</p>
                <p className="text-[11px] text-emerald-400">● Online · Fast Mini Model</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg p-1 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
              aria-label="Close chat"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 overflow-y-auto space-y-3 bg-slate-50 p-3.5 text-sm">
            {messages.map((m) => (
              <div key={m.id} className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}>
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    m.role === "user"
                      ? "bg-orange-500 text-white rounded-br-sm"
                      : "bg-white text-slate-800 border border-slate-200 rounded-bl-sm shadow-2xs"
                  }`}
                >
                  {m.text}
                </div>

                {m.products && m.products.length > 0 && (
                  <div className="mt-2 w-[90%] space-y-2">
                    {m.products.map((p) => {
                      const url = region === "ES" && p.urlES ? p.urlES : p.urlUS;
                      return (
                        <a
                          key={p.id}
                          href={url}
                          target="_blank"
                          rel="nofollow sponsored noopener noreferrer"
                          onClick={() =>
                            trackClick("chat-product", {
                              article_slug: p.id,
                              article_title: p.title,
                              category: "amazon",
                              target_url: url,
                            })
                          }
                          className="block rounded-xl border border-orange-200 bg-orange-50/70 p-2.5 text-xs hover:border-orange-400 transition"
                        >
                          <span className="font-bold text-orange-700">{p.badge}</span>
                          <p className="font-semibold text-slate-900 mt-0.5">{p.title}</p>
                          <span className="mt-1 inline-block font-bold text-orange-600">
                            View on Amazon ({region}) →
                          </span>
                        </a>
                      );
                    })}
                  </div>
                )}

                {m.articles && m.articles.length > 0 && (
                  <div className="mt-2 w-[90%] space-y-1.5">
                    {m.articles.map((a) => (
                      <Link
                        key={a.slug}
                        href={`/${a.category}/${a.slug}/`}
                        onClick={() =>
                          trackClick("chat-article", {
                            article_slug: a.slug,
                            article_title: a.title,
                            category: "article",
                            target_url: a.url,
                          })
                        }
                        className="block rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:border-orange-300"
                      >
                        📄 {a.title}
                      </Link>
                    ))}
                  </div>
                )}

                {m.options && m.options.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {m.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => sendText(opt)}
                        className="rounded-full border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:border-orange-400 hover:text-orange-600 transition cursor-pointer"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="inline-block rounded-2xl border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-500">
                Calculating quote...
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-slate-200 bg-white p-2.5">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about print pricing, PLA/PETG, or gear..."
              className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:border-orange-400 focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-orange-500 px-3.5 py-2 text-xs font-bold text-white hover:bg-orange-600 disabled:opacity-50 cursor-pointer"
            >
              Send
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full bg-[#0b1324] px-4 py-3 text-xs font-bold text-white shadow-2xl ring-2 ring-orange-500/70 hover:bg-slate-900 transition cursor-pointer"
        aria-label="Open 3D Print Pricing AI Chat"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-500 text-[11px] font-black">
          AI
        </span>
        <span>{open ? "Hide Advisor" : "Pricing AI Chat"}</span>
      </button>
    </div>
  );
}
