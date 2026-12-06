import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-sync-key",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
};

const OPENAI_API_KEY = Deno.env.get("OPENAI_API_KEY") || "";
const SUPABASE_URL = Deno.env.get("SUPABASE_URL") || "";
const SUPABASE_SERVICE_ROLE_KEY =
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

const SITE = "https://filamentcostguide.com";
const ALLOWED_MODELS = ["gpt-4o-mini", "gpt-4o"];
const AMAZON_TAG_US = "filamentcostguide-20";
const AMAZON_TAG_ES = "filamentcostguide-21";
const SYNC_KEY = "fcg-sync-2026";

interface AmazonCard {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  urlUS: string;
  urlES: string;
}

const amzUs = (q: string) =>
  `https://www.amazon.com/s?k=${encodeURIComponent(q)}&tag=${AMAZON_TAG_US}`;
const amzEs = (q: string) =>
  `https://www.amazon.es/s?k=${encodeURIComponent(q)}&tag=${AMAZON_TAG_ES}`;

const AMAZON_PICKS: Record<string, AmazonCard> = {
  "esun-pla-plus-1kg": {
    id: "esun-pla-plus-1kg",
    badge: "Best Value PLA+ Spool",
    title: "eSUN PLA+ 1.75mm Filament (1kg Spool)",
    subtitle: "Reliable dimensional tolerance and low-warp finish for paid custom commissions.",
    urlUS: amzUs("eSUN PLA+ 1.75mm 3D Printer Filament 1kg"),
    urlES: amzEs("eSUN PLA+ filamento 1.75mm 1kg"),
  },
  "overture-petg-1kg": {
    id: "overture-petg-1kg",
    badge: "Top Functional PETG",
    title: "OVERTURE PETG 1.75mm Filament (1kg with Build Surface)",
    subtitle: "Tough, heat-resistant PETG for brackets, enclosures, and outdoor custom parts.",
    urlUS: amzUs("OVERTURE PETG 1.75mm 3D Printer Filament 1kg"),
    urlES: amzEs("OVERTURE PETG filamento 1.75mm 1kg"),
  },
  "sunlu-s4-filament-dryer": {
    id: "sunlu-s4-filament-dryer",
    badge: "4-Spool Print Farm Dryer",
    title: "SUNLU FilaDryer S4 (4-Spool Filament Dryer Box)",
    subtitle: "Dries 4 spools simultaneously up to 70C to eliminate moisture-induced print failures.",
    urlUS: amzUs("SUNLU S4 4 spool filament dryer"),
    urlES: amzEs("SUNLU S4 secador filamento 4 bobinas"),
  },
  "sunlu-s2-filament-dryer": {
    id: "sunlu-s2-filament-dryer",
    badge: "Single-Spool Dryer",
    title: "SUNLU FilaDryer S2 (360-Degree Surround Heating)",
    subtitle: "Compact single-spool dryer ideal for keeping PETG and TPU dry while printing.",
    urlUS: amzUs("SUNLU FilaDryer S2 filament dryer"),
    urlES: amzEs("SUNLU S2 secador filamento 3D"),
  },
  "hardened-steel-nozzle-kit": {
    id: "hardened-steel-nozzle-kit",
    badge: "Wear-Resistant Nozzles",
    title: "Hardened Steel & High-Flow 0.4mm / 0.6mm Nozzle Kit",
    subtitle: "Extends nozzle life for matte, glow, and carbon-filled filaments while cutting print time.",
    urlUS: amzUs("hardened steel 3d printer nozzle kit 0.4 0.6mm"),
    urlES: amzEs("boquillas acero endurecido impresora 3D 0.4 0.6"),
  },
  "kill-a-watt-meter": {
    id: "kill-a-watt-meter",
    badge: "Real Wattage Tracking",
    title: "Digital Electricity Usage Monitor (kWh Watt Meter)",
    subtitle: "Measure exact printer kWh draw per print job instead of guessing PSU peak wattage.",
    urlUS: amzUs("P3 Kill A Watt electricity usage monitor"),
    urlES: amzEs("medidor consumo electrico enchufe kWh"),
  },
  "digital-gram-scale": {
    id: "digital-gram-scale",
    badge: "Exact Filament Weighing",
    title: "Digital Precision Gram Scale (0.1g Accuracy, 5kg Capacity)",
    subtitle: "Weigh finished prints, supports, and purge waste to price every gram accurately.",
    urlUS: amzUs("digital kitchen gram scale 0.1g 5kg stainless"),
    urlES: amzEs("bascula digital precision 0.1g 5kg"),
  },
  "deburring-finishing-kit": {
    id: "deburring-finishing-kit",
    badge: "Fast Post-Processing",
    title: "3D Print Deburring Tool, Flush Cutters & Finishing Kit",
    subtitle: "Cut brim removal and support cleanup labor time in half on client orders.",
    urlUS: amzUs("3D printer deburring tool flush cutter finishing kit"),
    urlES: amzEs("herramienta desbarbado alicates corte impresion 3D"),
  },
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

function estimateCostUsd(model: string, pt: number, ct: number): number {
  if (model === "gpt-4o") {
    return (pt * 2.5 + ct * 10) / 1_000_000;
  }
  return (pt * 0.15 + ct * 0.6) / 1_000_000;
}

const SYSTEM_PROMPT = `You are the FilamentCostGuide.com AI 3D Print Pricing Advisor (100% American English, US custom 3D printing market).
Your job is to help US makers, Etsy sellers, and small print farms price custom 3D prints profitably:
1. Production Cost Formula:
   - Filament Cost = (GramsUsed / SpoolGrams) * SpoolPriceUSD (e.g., 120g of $20/kg PLA = $2.40). Always remind makers to include supports & purge waste.
   - Electricity Cost = (AvgWatts / 1000) * PrintHours * ElectricityRateUSD (US avg ~$0.16/kWh; typical FDM printer averages 90W-140W steady-state, NOT full PSU rating).
   - Finishing / Post-Processing Labor = (FinishingMinutes / 60) * LaborRateUSD (e.g., 15 min @ $25/hr = $6.25).
   - Failure & Scrap Buffer = BaseCost * (FailureRatePct / 100) (typical 5%-10% for dialed-in PLA, 10%-15% for PETG/ABS).
   - Machine Depreciation & Nozzle Wear = PrintHours * WearPerHour (typical $0.25-$0.60/hr).
   - Suggested Retail Price = TotalProductionCost / (1 - DesiredMarginPct / 100) OR TotalProductionCost * (1 + MarkupPct / 100). Explain margin vs markup clearly!
2. Marketplace Fees (Etsy / Shopify / Stripe):
   - Remind sellers to factor ~9.5%-11% Etsy fees (6.5% transaction + 3%+$0.25 processing + listing) on top of retail price.
3. Recommend up to 2 relevant Amazon products from the catalog list (PLA/PETG spools, filament dryers, hardened nozzles, watt meters, gram scales, deburring tools). NEVER invent star ratings, review counts, or fixed Amazon prices.
4. Always reply concisely in clear US English (max ~190 words).

Return strictly valid JSON with keys:
{
  "reply": "string (clear cost math + suggested price + practical workshop tip in US English)",
  "suggested_options": ["2 to 3 short English follow-up chips"],
  "product_ids": ["0 to 2 IDs from the provided Amazon catalog list"],
  "article_slugs": ["0 to 3 slugs from the provided relevant articles list"]
}`;

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  if (req.method === "GET") {
    const { data: cfg } = await supabase
      .from("filamentcostguide_chat_config")
      .select("is_enabled, ai_model, welcome_message")
      .eq("id", "default")
      .maybeSingle();

    return json({
      is_enabled: cfg?.is_enabled ?? true,
      ai_model: cfg?.ai_model ?? "gpt-4o-mini",
      welcome_message:
        cfg?.welcome_message ||
        "Hi! 👋 I am the FilamentCostGuide.com AI 3D Print Pricing Advisor (fast mini model). Share your filament weight in grams, spool price, print time, finishing labor, or failure rate—I will calculate your exact production cost, suggested retail price, and recommend matching PLA/PETG filaments, dryers, nozzles, and finishing tools.",
    });
  }

  try {
    const body = await req.json().catch(() => ({}));
    const action = String(body.action || "chat");

    if (action === "sync_articles") {
      if (req.headers.get("x-sync-key") !== SYNC_KEY) {
        return json({ error: "Unauthorized" }, 401);
      }
      const rows = Array.isArray(body.articles) ? body.articles : [];
      if (!rows.length) return json({ synced: 0 });
      const now = new Date().toISOString();
      const clean = rows.map((r: Record<string, unknown>) => ({
        slug: String(r.slug || ""),
        title: String(r.title || ""),
        category: String(r.category || ""),
        category_name: String(r.category_name || ""),
        excerpt: String(r.excerpt || ""),
        featured_image: String(r.featured_image || ""),
        read_time: String(r.read_time || "7 min"),
        search_text: String(r.search_text || ""),
        active: r.active !== false,
        updated_at: now,
      }));
      const { error } = await supabase
        .from("filamentcostguide_articles")
        .upsert(clean, { onConflict: "slug" });
      if (error) return json({ error: error.message }, 500);
      return json({ ok: true, synced: clean.length });
    }

    if (action === "track_click") {
      const sessionId = body.session_id || null;
      const visitorId = String(body.visitor_id || "");
      const articleSlug = String(body.article_slug || "");
      const articleTitle = String(body.article_title || "");
      const category = String(body.category || "amazon");
      const targetUrl = String(body.target_url || "");
      const pageUrl = String(body.page_url || "");

      await supabase.from("filamentcostguide_chat_clicks").insert({
        session_id: sessionId,
        visitor_id: visitorId,
        article_slug: articleSlug,
        article_title: articleTitle,
        category,
        target_url: targetUrl,
        page_url: pageUrl,
      });

      if (sessionId) {
        const { data: sess } = await supabase
          .from("filamentcostguide_chat_sessions")
          .select("clicks_count, clicked_urls")
          .eq("id", sessionId)
          .maybeSingle();
        if (sess) {
          const urls = Array.isArray(sess.clicked_urls) ? sess.clicked_urls : [];
          if (targetUrl && !urls.includes(targetUrl)) urls.push(targetUrl);
          await supabase
            .from("filamentcostguide_chat_sessions")
            .update({
              clicks_count: (sess.clicks_count || 0) + 1,
              clicked_urls: urls.slice(-20),
            })
            .eq("id", sessionId);
        }
      }
      return json({ ok: true });
    }

    const { data: cfg } = await supabase
      .from("filamentcostguide_chat_config")
      .select("*")
      .eq("id", "default")
      .maybeSingle();

    if (cfg && cfg.is_enabled === false) {
      return json({ error: "Chat is currently paused." }, 503);
    }

    const model = ALLOWED_MODELS.includes(String(cfg?.ai_model))
      ? String(cfg.ai_model)
      : "gpt-4o-mini";
    const temperature = Number(cfg?.temperature ?? 0.35);
    const maxMsgs = Number(cfg?.max_messages_per_session ?? 30);
    const customInstr = String(cfg?.custom_instructions || "").trim();

    const userMessage = String(body.message || "").trim().slice(0, 1500);
    if (!userMessage) return json({ error: "Empty message" }, 400);

    const visitorId = String(body.visitor_id || "anon").slice(0, 120);
    const pageUrl = String(body.page_url || SITE).slice(0, 300);
    const userAgent = (req.headers.get("user-agent") || "").slice(0, 280);
    let sessionId: string | null = body.session_id ? String(body.session_id) : null;

    if (!sessionId) {
      const { data: created } = await supabase
        .from("filamentcostguide_chat_sessions")
        .insert({
          visitor_id: visitorId,
          page_url: pageUrl,
          user_agent: userAgent,
          first_user_message: userMessage,
          last_user_message: userMessage,
          messages_count: 1,
          model_used: model,
        })
        .select("id")
        .single();
      sessionId = created?.id || null;
    }

    let history: Array<{ role: string; content: string }> = [];
    if (sessionId) {
      const { data: prev } = await supabase
        .from("filamentcostguide_chat_messages")
        .select("role, content")
        .eq("session_id", sessionId)
        .order("created_at", { ascending: true })
        .limit(12);
      if (prev) history = prev;
      if (history.length >= maxMsgs * 2) {
        return json({
          session_id: sessionId,
          reply: "You have reached the message limit for this session. Use our interactive 3D Print Cost Calculator on the home page or refresh to start a new thread.",
          suggested_options: ["Calculate 150g PLA print price", "Compare PLA vs PETG profit margins"],
          recommended_articles: [],
          recommended_products: [],
        });
      }
      await supabase.from("filamentcostguide_chat_messages").insert({
        session_id: sessionId,
        role: "user",
        content: userMessage,
        model,
      });
    }

    const terms = userMessage
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 2)
      .slice(0, 6);

    let matchedArticles: Array<{
      slug: string;
      title: string;
      category: string;
      category_name: string;
      url: string;
      excerpt: string;
    }> = [];

    if (terms.length > 0) {
      const { data: artRows } = await supabase
        .from("filamentcostguide_articles")
        .select("slug, title, category, category_name, excerpt, search_text")
        .eq("active", true)
        .limit(500);

      if (artRows && artRows.length > 0) {
        const scored = artRows.map((a) => {
          const hay = `${a.title} ${a.search_text || ""} ${a.category_name}`.toLowerCase();
          let sc = 0;
          for (const t of terms) if (hay.includes(t)) sc += 1;
          return { a, sc };
        });
        scored.sort((x, y) => y.sc - x.sc);
        matchedArticles = scored
          .filter((s) => s.sc > 0)
          .slice(0, 6)
          .map(({ a }) => ({
            slug: a.slug,
            title: a.title,
            category: a.category,
            category_name: a.category_name,
            url: `${SITE}/${a.category}/${a.slug}/`,
            excerpt: a.excerpt || "",
          }));
      }
    }

    const productContext = Object.values(AMAZON_PICKS)
      .map((p) => `- ${p.id}: ${p.title} (${p.subtitle})`)
      .join("\n");
    const articleContext = matchedArticles.length
      ? matchedArticles.map((a) => `- ${a.slug} (${a.category}): ${a.title}`).join("\n")
      : "- #calculator: Interactive 3D Print Cost & Pricing Calculator";

    const messagesPayload = [
      {
        role: "system",
        content: `${SYSTEM_PROMPT}${customInstr ? `\n\nExtra admin instructions:\n${customInstr}` : ""}\n\nAvailable Amazon product IDs:\n${productContext}\n\nRelevant site articles:\n${articleContext}`,
      },
      ...history.map((m) => ({
        role: m.role === "assistant" ? "assistant" : "user",
        content: m.content,
      })),
      { role: "user", content: userMessage },
    ];

    const aiRes = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        temperature,
        max_tokens: 540,
        response_format: { type: "json_object" },
        messages: messagesPayload,
      }),
    });

    const aiJson = await aiRes.json();
    const rawContent = aiJson?.choices?.[0]?.message?.content || "{}";
    let parsed: {
      reply?: string;
      suggested_options?: string[];
      product_ids?: string[];
      article_slugs?: string[];
    } = {};
    try {
      parsed = JSON.parse(rawContent);
    } catch {
      parsed = { reply: rawContent };
    }

    const reply =
      String(parsed.reply || "").trim() ||
      "For a quick benchmark, a 120g PLA print from a $20/kg spool costs $2.40 in filament, ~$0.15 in electricity (5 hrs @ 180W, $0.16/kWh), plus finishing labor and a 10% failure buffer. Share your grams, print hours, and target margin for an exact retail quote.";
    const suggestedOptions = Array.isArray(parsed.suggested_options)
      ? parsed.suggested_options.slice(0, 3).map(String)
      : [
          "Price a 150g PETG print with 20 min sanding",
          "Best filament dryer for print farms",
          "How much markup for Etsy 3D prints?",
        ];

    const chosenProds = (Array.isArray(parsed.product_ids) ? parsed.product_ids : [])
      .map((id) => AMAZON_PICKS[id])
      .filter(Boolean)
      .slice(0, 2);

    const chosenSlugs = new Set(Array.isArray(parsed.article_slugs) ? parsed.article_slugs : []);
    const chosenArticles = matchedArticles
      .filter((a) => chosenSlugs.has(a.slug))
      .slice(0, 3);
    if (chosenArticles.length === 0 && matchedArticles.length > 0) {
      chosenArticles.push(...matchedArticles.slice(0, 2));
    }

    const pt = Number(aiJson?.usage?.prompt_tokens || 0);
    const ct = Number(aiJson?.usage?.completion_tokens || 0);
    const tt = Number(aiJson?.usage?.total_tokens || pt + ct);
    const costUsd = estimateCostUsd(model, pt, ct);

    if (sessionId) {
      await supabase.from("filamentcostguide_chat_messages").insert({
        session_id: sessionId,
        role: "assistant",
        content: reply,
        recommended_articles: chosenArticles,
        suggested_options: suggestedOptions,
        model,
        prompt_tokens: pt,
        completion_tokens: ct,
        total_tokens: tt,
        cost_usd: costUsd,
      });

      const { data: sess } = await supabase
        .from("filamentcostguide_chat_sessions")
        .select("messages_count, prompt_tokens, completion_tokens, total_tokens, estimated_cost_usd")
        .eq("id", sessionId)
        .maybeSingle();

      await supabase
        .from("filamentcostguide_chat_sessions")
        .update({
          last_user_message: userMessage,
          messages_count: (sess?.messages_count || 1) + 1,
          recommended_articles: chosenArticles,
          prompt_tokens: (sess?.prompt_tokens || 0) + pt,
          completion_tokens: (sess?.completion_tokens || 0) + ct,
          total_tokens: (sess?.total_tokens || 0) + tt,
          estimated_cost_usd: Number(sess?.estimated_cost_usd || 0) + costUsd,
          model_used: model,
          last_message_at: new Date().toISOString(),
        })
        .eq("id", sessionId);
    }

    await supabase.from("token_usage").insert({
      source: "filamentcostguide.com",
      content_type: "ai_chat",
      model,
      prompt_tokens: pt,
      completion_tokens: ct,
      total_tokens: tt,
      images_generated: 0,
      estimated_cost_usd: costUsd,
      slug: sessionId || "anon",
    });

    return json({
      session_id: sessionId,
      model,
      reply,
      suggested_options: suggestedOptions,
      recommended_articles: chosenArticles,
      recommended_products: chosenProds,
    });
  } catch (err) {
    console.error("filamentcostguide-chat error:", err);
    return json({ error: String((err as Error).message || err) }, 500);
  }
});
