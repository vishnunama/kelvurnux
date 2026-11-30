import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const APP_DIR = path.join(ROOT, "app");
const PUBLIC_DIR = path.join(ROOT, "public");
const QUEUE_FILE = path.join(ROOT, "scripts", "linkedin-queue.json");

const SITE_URL = process.env.SITE_URL || "https://kvaornux.com";
const WEBHOOK_URL = process.env.MAKE_LINKEDIN_WEBHOOK_URL || "";
const FALLBACK_IMAGES = [
  "/assets/hero-img.jpg",
  "/assets/features-img.jpg",
  "/assets/design-your-platform.jpg",
  "/assets/sol-card-1.jpg",
  "/assets/sol-card-2.jpg",
  "/assets/sol-card-3.jpg",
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

/**
 * Recursively find all page.tsx / page.ts / page.jsx / page.js files under app/
 */
function findPageFiles(dir, currentRoute = "") {
  const results = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    if (entry.name.startsWith(".") || entry.name === "node_modules") continue;
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      // Route groups like (marketing) don't add to URL path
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

function extractMetadata(filePath, route) {
  const dir = path.dirname(filePath);
  const content = fs.readFileSync(filePath, "utf8");

  // Extract title (supports absolute: "..." or title: "...")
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
    // Fallback to readable slug
    title = route
      .split("/")
      .filter(Boolean)
      .pop()
      .replace(/-/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());
  }

  // Extract description
  let description = "";
  const descMatch = content.match(
    /description:\s*\n?\s*(['"`])((?:\\.|(?!\1)[\s\S])*?)\1/
  );
  if (descMatch) {
    description = cleanString(descMatch[2]);
  }

  // Try to find a LinkedIn-compatible (.jpg/.png/.gif) image referenced in the folder
  let imagePath = "";
  const folderFiles = fs
    .readdirSync(dir)
    .filter((f) => /\.(tsx|ts|jsx|js)$/.test(f));

  for (const f of folderFiles) {
    const src = fs.readFileSync(path.join(dir, f), "utf8");
    const imgMatches = src.matchAll(
      /["'`](\/assets\/[^"'`\s]+\.(?:jpg|jpeg|png|gif))["'`]/gi
    );
    for (const m of imgMatches) {
      const candidate = m[1];
      if (fs.existsSync(path.join(PUBLIC_DIR, candidate))) {
        imagePath = candidate;
        break;
      }
    }
    if (imagePath) break;
  }

  if (!imagePath) {
    // Deterministic fallback from verified JPG assets
    const hash = [...route].reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    imagePath = FALLBACK_IMAGES[hash % FALLBACK_IMAGES.length];
  }

  return {
    slug: route,
    title: title.replace(/\s*\|\s*KVAORNUX$/i, "").trim(),
    description,
    imageUrl: `${SITE_URL}${imagePath}`,
    pageUrl: `${SITE_URL}${route}`,
  };
}

function buildHashtags(route) {
  const tags = new Set(["#iGaming", "#Kvaornux"]);
  const lower = route.toLowerCase();
  if (lower.includes("casino")) tags.add("#OnlineCasino");
  if (lower.includes("sportsbook") || lower.includes("bookmaker"))
    tags.add("#Sportsbook");
  if (lower.includes("crypto")) tags.add("#CryptoCasino");
  if (lower.includes("sweepstakes")) tags.add("#SweepstakesCasino");
  if (lower.includes("white-label")) tags.add("#WhiteLabel");
  if (lower.includes("turnkey")) tags.add("#TurnkeySolutions");
  if (lower.includes("licensing")) tags.add("#iGamingLicensing");
  if (lower.includes("blog")) tags.add("#iGamingInsights");
  if (lower.includes("case-stud")) tags.add("#CaseStudy");
  return [...tags].slice(0, 5).join(" ");
}

function buildLinkedInText(item) {
  const isBlog = item.slug.startsWith("/blog/");
  const isLicensing = item.slug.startsWith("/igaming-licensing/");
  const hook = isBlog
    ? `New Guide: ${item.title}`
    : isLicensing
      ? `Licensing Spotlight: ${item.title}`
      : `${item.title} — Built for Scale`;

  const body =
    item.description ||
    `Explore how Kvaornux helps operators launch and scale faster with ${item.title}.`;

  const hashtags = buildHashtags(item.slug);
  return `${hook}\n\n${body}\n\nRead more: ${item.pageUrl}\n\n${hashtags}`;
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
      // Refresh metadata for still-pending items in case title/desc/image changed
      const existing = existingBySlug.get(meta.slug);
      if (existing.status === "pending") {
        existing.title = meta.title;
        existing.description = meta.description;
        existing.imageUrl = meta.imageUrl;
        existing.pageUrl = meta.pageUrl;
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
} else if (command === "post") {
  await postNext();
} else {
  console.error(`Unknown command: ${command}. Use "sync" or "post".`);
  process.exit(1);
}
