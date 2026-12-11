import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const APP_DIR = path.join(ROOT, "app");
const PUBLIC_DIR = path.join(ROOT, "public");
const AI_ASSETS_DIR = path.join(ROOT, "public", "assets", "linkedin-ai");
const QUEUE_FILE = path.join(ROOT, "scripts", "linkedin-queue.json");

const SITE_URL = process.env.SITE_URL || "https://kvaornux.com";
const RAW_BASE_URL =
  process.env.RAW_BASE_URL ||
  "https://raw.githubusercontent.com/vishnunama/kelvurnux/main";
const WEBHOOK_URL = process.env.MAKE_LINKEDIN_WEBHOOK_URL || "";
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "";
const OPENAI_API_KEY = process.env.OPENAI_API_KEY || "";

const TOPIC_BANNERS = [
  { match: "crypto", path: "/assets/features/crypto-casino-white-label-banner.jpg" },
  { match: "sportsbook", path: "/assets/features/sportsbook-integration-banner.jpg" },
  { match: "bookmaker", path: "/assets/features/white-label-sportsbook-providers-banner.jpg" },
  { match: "sweepstakes", path: "/assets/features/what-is-sweepstakes-casino-software-banner.jpg" },
  { match: "turnkey", path: "/assets/features/white-label-vs-turnkey-casino-banner.jpg" },
  { match: "white-label", path: "/assets/features/white-label-casino-integration-banner.jpg" },
  { match: "licensing", path: "/assets/licensing/checklist-hero.jpg" },
  { match: "aggregator", path: "/assets/features/sweepstakes-casino-api-integration-banner.jpg" },
  { match: "casino", path: "/assets/features/gambling-software-for-sale-banner.jpg" },
  { match: "igaming", path: "/assets/features/start-your-own-igaming-business-banner.jpg" },
];

const ROTATING_SITE_BANNERS = [
  "/assets/features/start-your-own-igaming-business-banner.jpg",
  "/assets/features/white-label-casino-integration-banner.jpg",
  "/assets/features/sportsbook-integration-banner.jpg",
  "/assets/features/crypto-casino-white-label-banner.jpg",
  "/assets/features/gambling-software-for-sale-banner.jpg",
  "/assets/features/white-label-vs-turnkey-casino-banner.jpg",
  "/assets/design-your-platform.jpg",
  "/assets/hero-img.jpg",
  "/assets/features-img.jpg",
];

// Utility/legal/internal routes that should not be posted to LinkedIn
const IGNORED_PREFIXES = [
  "/api",
  "/privacy-policy",
  "/terms-and-conditions",
  "/cookie-policy",
  "/aml-kyc-policy",
  "/responsible-gaming-policy",
  "/thank-you",
];

function isIgnoredRoute(route) {
  if (route === "/") return true;
  if (route.includes("[") || route.includes("]")) return true;
  return IGNORED_PREFIXES.some(
    (prefix) => route === prefix || route.startsWith(`${prefix}/`)
  );
}

function findPageFiles(dir, currentRoute = "") {
  const results = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    if (entry.name.startsWith(".") || entry.name === "node_modules") continue;
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      const segment =
        entry.name.startsWith("(") && entry.name.endsWith(")")
          ? ""
          : `/${entry.name}`;
      results.push(...findPageFiles(fullPath, `${currentRoute}${segment}`));
    } else if (/^page\.(tsx|ts|jsx|js)$/.test(entry.name)) {
      const route = currentRoute || "/";
      if (!isIgnoredRoute(route)) {
        results.push({ route, filePath: fullPath });
      }
    }
  }

  return results;
}

function cleanString(str) {
  return str
    .replace(/\\n/g, " ")
    .replace(/\\'/g, "'")
    .replace(/\\"/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

function getCategory(route) {
  if (route.startsWith("/blog")) return "iGaming Blog";
  if (route.startsWith("/igaming-licensing")) return "Licensing Guide";
  if (route.startsWith("/igaming-case-studies")) return "Case Study";
  return "Platform Solution";
}

function slugToFileName(route) {
  return (
    route
      .replace(/^\//, "")
      .replace(/[^a-zA-Z0-9-_]+/g, "-")
      .replace(/-+/g, "-")
      .toLowerCase() + ".png"
  );
}

function buildOgBannerUrl({ title, category, subtitle, visualUrl }) {
  const params = new URLSearchParams({
    title: title.slice(0, 100),
    category: category.slice(0, 40),
    subtitle: (
      subtitle || "Turnkey Casino, Sportsbook & Game Aggregator Infrastructure"
    ).slice(0, 130),
  });
  if (visualUrl) {
    params.set("visualUrl", visualUrl);
  }
  return `${SITE_URL}/api/og?${params.toString()}`;
}

function pickSiteVisualUrl(filePath, route) {
  const dir = path.dirname(filePath);
  const slugName = route.split("/").filter(Boolean).pop() || "";

  // 1. Check for a dedicated banner in public/assets/features/<slug>-banner.jpg
  const dedicatedBanner = `/assets/features/${slugName}-banner.jpg`;
  if (slugName && fs.existsSync(path.join(PUBLIC_DIR, dedicatedBanner))) {
    return `${SITE_URL}${dedicatedBanner}`;
  }

  // 2. Check for a JPG/PNG image referenced in the page's folder
  const folderFiles = fs
    .readdirSync(dir)
    .filter((f) => /\.(tsx|ts|jsx|js)$/.test(f));

  for (const f of folderFiles) {
    const src = fs.readFileSync(path.join(dir, f), "utf8");
    const imgMatches = src.matchAll(
      /["'`](\/assets\/[^"'`\s]+\.(?:jpg|jpeg|png))["'`]/gi
    );
    for (const m of imgMatches) {
      const candidate = m[1];
      if (
        !candidate.includes("logo") &&
        !candidate.includes("favicon") &&
        fs.existsSync(path.join(PUBLIC_DIR, candidate))
      ) {
        return `${SITE_URL}${candidate}`;
      }
    }
  }

  // 3. Match by page topic
  const lower = route.toLowerCase();
  for (const entry of TOPIC_BANNERS) {
    if (lower.includes(entry.match) && fs.existsSync(path.join(PUBLIC_DIR, entry.path))) {
      return `${SITE_URL}${entry.path}`;
    }
  }

  // 4. Deterministic rotation across site banners
  const hash = [...route].reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const picked = ROTATING_SITE_BANNERS[hash % ROTATING_SITE_BANNERS.length];
  return `${SITE_URL}${picked}`;
}

function extractMetadata(filePath, route) {
  const content = fs.readFileSync(filePath, "utf8");

  let title = "";
  const absTitleMatch = content.match(
    /title:\s*\{[^}]*absolute:\s*(['"`])((?:\\.|(?!\1).)*)\1/s
  );
  const simpleTitleMatch = content.match(
    /title:\s*(['"`])((?:\\.|(?!\1).)*)\1/
  );
  if (absTitleMatch) {
    title = cleanString(absTitleMatch[2]);
  } else if (simpleTitleMatch) {
    title = cleanString(simpleTitleMatch[2]);
  } else {
    title = route
      .split("/")
      .filter(Boolean)
      .pop()
      .replace(/-/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());
  }

  title = title.replace(/\s*\|\s*KVAORNUX$/i, "").trim();

  let description = "";
  const descMatch = content.match(
    /description:\s*\n?\s*(['"`])((?:\\.|(?!\1)[\s\S])*?)\1/
  );
  if (descMatch) {
    description = cleanString(descMatch[2]);
  }

  const category = getCategory(route);
  const visualUrl = pickSiteVisualUrl(filePath, route);

  return {
    slug: route,
    title,
    category,
    description,
    visualUrl,
    imageUrl: buildOgBannerUrl({ title, category, subtitle: description, visualUrl }),
    pageUrl: `${SITE_URL}${route}`,
  };
}

function buildHashtags(route) {
  const tags = new Set(["#iGaming", "#iGamingSoftware", "#B2BiGaming", "#Kvaornux"]);
  const lower = route.toLowerCase();
  if (lower.includes("crypto")) {
    tags.add("#CryptoCasino");
    tags.add("#Web3Gaming");
  }
  if (lower.includes("sweepstakes")) {
    tags.add("#SweepstakesCasino");
    tags.add("#SocialCasino");
  }
  if (lower.includes("sportsbook") || lower.includes("bookmaker")) {
    tags.add("#SportsbookSoftware");
    tags.add("#SportsbookAPI");
  }
  if (lower.includes("white-label")) tags.add("#WhiteLabelCasino");
  if (lower.includes("turnkey")) tags.add("#TurnkeyCasino");
  if (lower.includes("aggregator") || lower.includes("api")) tags.add("#CasinoAPI");
  if (lower.includes("licensing")) tags.add("#iGamingLicensing");
  if (lower.includes("casino")) tags.add("#OnlineCasinoSoftware");
  if (lower.includes("case-stud")) tags.add("#iGamingCaseStudy");
  return [...tags].slice(0, 6).join(" ");
}

function getBuyerKeywords(route) {
  const lower = route.toLowerCase();
  if (lower.includes("crypto")) {
    return "crypto casino white label, Web3 wallet integration, instant crypto settlements, provably fair gaming";
  }
  if (lower.includes("sweepstakes")) {
    return "sweepstakes casino software, dual-currency social casino platform, US-ready compliance, rapid launch";
  }
  if (lower.includes("sportsbook") || lower.includes("bookmaker")) {
    return "turnkey sportsbook software, real-time odds feeds, sportsbook API integration, risk & PAM management";
  }
  if (lower.includes("licensing")) {
    return "iGaming license requirements, global gaming compliance, casino licensing cost & timeline, regulated operator setup";
  }
  if (lower.includes("aggregator") || lower.includes("api")) {
    return "casino game aggregator API, 150+ game providers, single API integration, seamless wallet architecture";
  }
  return "turnkey casino software, white label iGaming platform, 150+ game integrations, scalable B2B operator tech";
}

function buildLinkedInText(item) {
  const isBlog = item.slug.startsWith("/blog/");
  const isLicensing = item.slug.startsWith("/igaming-licensing/");
  const lower = item.slug.toLowerCase();

  const hook = isBlog
    ? `Looking for clarity on ${item.title}? Here is what B2B operators need to know.`
    : isLicensing
      ? `Planning your ${item.title}? Key compliance & licensing insights for iGaming operators.`
      : `Launching or scaling your iGaming brand? Explore ${item.title} by Kvaornux.`;

  const summary =
    item.description ||
    `Discover how Kvaornux delivers enterprise-grade ${item.title} with rapid deployment, full ownership, and global compliance.`;

  const keywords = getBuyerKeywords(item.slug);
  const bulletPoints = [
    `• Built for B2B Operators: ${keywords}`,
    `• Enterprise Architecture: Scalable PAM, seamless payments & 150+ certified game studios`,
    lower.includes("licensing")
      ? `• Regulatory Clarity: Practical requirements, timelines & software readiness`
      : `• Faster Time-to-Market: Launch-ready infrastructure without technical bottlenecks`,
  ].join("\n");

  const cta = `Read the full breakdown & request a live demo:\n${item.pageUrl}`;
  const hashtags = buildHashtags(item.slug);

  return `${hook}\n\n${summary}\n\n${bulletPoints}\n\n${cta}\n\n${hashtags}`;
}

function buildFounderText(item) {
  const isBlog = item.slug.startsWith("/blog/");
  const isLicensing = item.slug.startsWith("/igaming-licensing/");
  const keywords = getBuyerKeywords(item.slug);

  const opener = isBlog
    ? `Every week, iGaming founders ask me the same question about ${item.title}.`
    : isLicensing
      ? `One of the biggest bottlenecks I see operators face is ${item.title}.`
      : `When we built ${item.title} at Kvaornux, we focused on what B2B operators actually need to scale.`;

  const insight =
    item.description ||
    `Most platforms slow operators down with rigid setups. We focus on ${keywords}.`;

  const closing = [
    `Here is what actually matters:`,
    `→ Fast, predictable go-live without technical debt`,
    `→ Full platform control, 150+ certified studios & compliant payment flows`,
    ``,
    `Full breakdown here: ${item.pageUrl}`,
    `If you're planning a launch or upgrade this quarter, drop a comment or DM me directly.`,
    ``,
    buildHashtags(item.slug),
  ].join("\n");

  return `${opener}\n\n${insight}\n\n${closing}`;
}

function buildTelegramText(item) {
  const headline = `🚀 ${item.title}`;
  const summary = (
    item.description ||
    `Enterprise-grade ${item.title} built for fast launch and global scale.`
  ).slice(0, 420);

  const msg = [
    headline,
    ``,
    summary,
    ``,
    `🔗 Read full guide: ${item.pageUrl}`,
    `📩 Book a Demo / DM: @kvaornux`,
    ``,
    buildHashtags(item.slug),
  ].join("\n");

  // Telegram photo captions have a 1024-character limit
  return msg.slice(0, 980);
}

function loadQueue() {
  if (!fs.existsSync(QUEUE_FILE)) {
    return { updatedAt: null, items: [] };
  }
  return JSON.parse(fs.readFileSync(QUEUE_FILE, "utf8"));
}

function saveQueue(queue) {
  queue.updatedAt = new Date().toISOString();
  fs.writeFileSync(QUEUE_FILE, JSON.stringify(queue, null, 2) + "\n", "utf8");
}

function syncQueue() {
  const queue = loadQueue();
  const existingBySlug = new Map(queue.items.map((item) => [item.slug, item]));
  const pages = findPageFiles(APP_DIR).sort((a, b) =>
    a.route.localeCompare(b.route)
  );

  let added = 0;
  for (const page of pages) {
    const meta = extractMetadata(page.filePath, page.route);
    if (!existingBySlug.has(meta.slug)) {
      queue.items.push({
        ...meta,
        status: "pending",
        addedAt: new Date().toISOString(),
        postedAt: null,
      });
      added++;
    } else {
      const existing = existingBySlug.get(meta.slug);
      if (existing.status === "pending") {
        existing.title = meta.title;
        existing.category = meta.category;
        existing.description = meta.description;
        existing.pageUrl = meta.pageUrl;

        const customBannerName = slugToFileName(meta.slug);
        const customBannerPath = path.join(AI_ASSETS_DIR, customBannerName);
        if (fs.existsSync(customBannerPath)) {
          existing.imageUrl = `${RAW_BASE_URL}/public/assets/linkedin-ai/${customBannerName}`;
        } else {
          existing.imageUrl = buildOgBannerUrl({
            title: meta.title,
            category: meta.category,
            subtitle: meta.description,
            visualUrl: existing.aiVisualUrl || meta.visualUrl || null,
          });
        }
      }
    }
  }

  saveQueue(queue);
  const pendingCount = queue.items.filter((i) => i.status === "pending").length;
  console.log(
    `Synced queue: ${queue.items.length} total pages (${added} newly added, ${pendingCount} pending).`
  );
  return queue;
}

function buildAiPrompt(item) {
  return [
    `Create a sleek, photorealistic 3D futuristic B2B iGaming & fintech illustration representing "${item.title}".`,
    `Style: deep obsidian dark background (#06080b), glowing emerald-mint (#00ebaa) rim lighting, translucent frosted glassmorphic 3D UI cards, abstract metallic geometric shapes, and subtle tech data nodes.`,
    `Do NOT include any text, letters, words, or logos in the image.`,
  ].join(" ");
}

async function generateWithGemini(prompt) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image:generateContent?key=${encodeURIComponent(GEMINI_API_KEY)}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseModalities: ["IMAGE"] },
    }),
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Nano Banana (Gemini) error (${res.status}): ${errText}`);
  }
  const data = await res.json();
  const parts = data?.candidates?.[0]?.content?.parts || [];
  const imagePart = parts.find((p) => p?.inlineData?.data);
  if (!imagePart) {
    throw new Error("Nano Banana (Gemini) returned no image bytes.");
  }
  return Buffer.from(imagePart.inlineData.data, "base64");
}

async function generateWithOpenAI(prompt) {
  const res = await fetch("https://api.openai.com/v1/images/generations", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: "gpt-image-1",
      prompt,
      size: "1024x1024",
    }),
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`OpenAI Image error (${res.status}): ${errText}`);
  }
  const data = await res.json();
  const b64 = data?.data?.[0]?.b64_json;
  if (b64) return Buffer.from(b64, "base64");
  const imgUrl = data?.data?.[0]?.url;
  if (!imgUrl) throw new Error("OpenAI returned no image.");
  const imgRes = await fetch(imgUrl);
  return Buffer.from(await imgRes.arrayBuffer());
}

async function prepareNext() {
  const queue = syncQueue();
  const nextItem = queue.items.find((i) => i.status === "pending");
  if (!nextItem) {
    console.log("No pending pages to prepare.");
    return;
  }

  if (!GEMINI_API_KEY && !OPENAI_API_KEY) {
    console.log(
      "No GEMINI_API_KEY or OPENAI_API_KEY set; using default /api/og visual."
    );
    return;
  }

  const fileName = slugToFileName(nextItem.slug);
  const outPath = path.join(AI_ASSETS_DIR, fileName);

  try {
    fs.mkdirSync(AI_ASSETS_DIR, { recursive: true });
    const prompt = buildAiPrompt(nextItem);
    console.log(`Generating AI 3D visual for ${nextItem.slug}...`);

    const buffer = GEMINI_API_KEY
      ? await generateWithGemini(prompt)
      : await generateWithOpenAI(prompt);

    fs.writeFileSync(outPath, buffer);
    const rawVisualUrl = `${RAW_BASE_URL}/public/assets/linkedin-ai/${fileName}`;
    nextItem.aiVisualUrl = rawVisualUrl;
    nextItem.imageUrl = buildOgBannerUrl({
      title: nextItem.title,
      category: nextItem.category || getCategory(nextItem.slug),
      subtitle: nextItem.description,
      visualUrl: rawVisualUrl,
    });
    saveQueue(queue);
    console.log(`Saved AI visual to public/assets/linkedin-ai/${fileName}`);
  } catch (err) {
    console.warn(
      `AI image generation failed (falling back to default /api/og visual): ${err.message}`
    );
  }
}

async function postNext() {
  const queue = syncQueue();
  const nextItem = queue.items.find((i) => i.status === "pending");

  if (!nextItem) {
    console.log("No pending pages left to post to LinkedIn.");
    return;
  }

  if (!WEBHOOK_URL) {
    throw new Error(
      "MAKE_LINKEDIN_WEBHOOK_URL environment variable is not set."
    );
  }

  const payload = {
    title: nextItem.title,
    text: buildLinkedInText(nextItem),
    founderText: buildFounderText(nextItem),
    telegramText: buildTelegramText(nextItem),
    imageUrl: nextItem.imageUrl,
    pageUrl: nextItem.pageUrl,
    slug: nextItem.slug,
  };

  console.log(`Posting to LinkedIn via Make.com: ${nextItem.slug}`);
  const res = await fetch(WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Make.com webhook failed (${res.status}): ${body}`);
  }

  nextItem.status = "posted";
  nextItem.postedAt = new Date().toISOString();
  saveQueue(queue);
  console.log(`Successfully queued/posted: ${nextItem.slug}`);
}

const command = process.argv[2] || "sync";
if (command === "sync") {
  syncQueue();
} else if (command === "prepare") {
  await prepareNext();
} else if (command === "post") {
  await postNext();
} else {
  console.error(
    `Unknown command: ${command}. Use "sync", "prepare", or "post".`
  );
  process.exit(1);
}
