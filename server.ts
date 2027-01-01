import express from "express";
import dotenv from "dotenv";
import path from "path";
import fs from "fs";
import crypto from "crypto";
import zlib from "zlib";
import { spawn } from "child_process";
import { fileURLToPath } from "url";
import { GoogleGenAI, Type, ThinkingLevel } from "@google/genai";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.set("trust proxy", true);
const PORT = 3000;

// Allow large audio, image & video/animation uploads
app.use(express.json({ limit: "65mb" }));

// Ensure persistent directories exist for shared website audio, custom media & state
const PUBLIC_AUDIO_DIR = path.join(__dirname, "public", "audio");
const PUBLIC_CUSTOM_MEDIA_DIR = path.join(__dirname, "public", "assets", "custom-media");
const DATA_DIR = path.join(__dirname, "data");
const STORE_FILE = path.join(DATA_DIR, "mantras-store.json");

if (!fs.existsSync(PUBLIC_AUDIO_DIR)) {
  fs.mkdirSync(PUBLIC_AUDIO_DIR, { recursive: true });
}
if (!fs.existsSync(PUBLIC_CUSTOM_MEDIA_DIR)) {
  fs.mkdirSync(PUBLIC_CUSTOM_MEDIA_DIR, { recursive: true });
}
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

export interface CustomMediaItem {
  id: string;
  url: string;
  fileName: string;
  caption?: string;
  createdAt: string;
}

interface PersistedStore {
  audioMap: Record<
    string,
    {
      audioUrl: string;
      fileName: string;
      sourceType: "server_file" | "folder_path";
      updatedAt: string;
    }
  >;
  customMantras: any[];
  customMediaMap: Record<string, CustomMediaItem[]>;
  hiddenDefaultSlots: Record<string, boolean>;
  mantraOverrides: Record<string, any>;
  tabAssignments: Record<string, string[]>;
}

function readPersistedStore(): PersistedStore {
  try {
    if (fs.existsSync(STORE_FILE)) {
      const raw = fs.readFileSync(STORE_FILE, "utf-8");
      const parsed = JSON.parse(raw);
      const rawHidden =
        parsed.hiddenDefaultSlots && typeof parsed.hiddenDefaultSlots === "object"
          ? parsed.hiddenDefaultSlots
          : {};
      const rawCustomMedia =
        parsed.customMediaMap && typeof parsed.customMediaMap === "object"
          ? parsed.customMediaMap
          : {};
      const cleanHidden: Record<string, boolean> = {};
      for (const [k, v] of Object.entries(rawHidden)) {
        if (v !== true) continue;
        const customList = Array.isArray(rawCustomMedia[k]) ? rawCustomMedia[k] : [];
        if (k.startsWith("sankalpa-mantra__stanza__") && customList.length === 0) {
          continue;
        }
        cleanHidden[k] = true;
      }
      return {
        audioMap: parsed.audioMap || {},
        customMantras: Array.isArray(parsed.customMantras) ? parsed.customMantras : [],
        customMediaMap: rawCustomMedia,
        hiddenDefaultSlots: cleanHidden,
        mantraOverrides:
          parsed.mantraOverrides && typeof parsed.mantraOverrides === "object"
            ? parsed.mantraOverrides
            : {},
        tabAssignments:
          parsed.tabAssignments && typeof parsed.tabAssignments === "object"
            ? parsed.tabAssignments
            : {},
      };
    }
  } catch (err) {
    console.error("Error reading mantras-store.json:", err);
  }
  return {
    audioMap: {},
    customMantras: [],
    customMediaMap: {},
    hiddenDefaultSlots: {},
    mantraOverrides: {},
    tabAssignments: {},
  };
}

function writePersistedStore(store: PersistedStore) {
  try {
    const tmpFile = `${STORE_FILE}.${crypto.randomUUID()}.tmp`;
    fs.writeFileSync(tmpFile, JSON.stringify(store, null, 2), "utf-8");
    fs.renameSync(tmpFile, STORE_FILE);
  } catch (err) {
    console.error("Error writing mantras-store.json:", err);
  }
}

// HMAC signing key in memory (or SESSION_SECRET from env) — zero hardcoded fallback string
const SERVER_TOKEN_SECRET = process.env.SESSION_SECRET
  ? Buffer.from(process.env.SESSION_SECRET, "utf-8")
  : crypto.randomBytes(32);

const TOKEN_TTL_MS = 4 * 60 * 60 * 1000; // 4 hours

function issueAdminBearerToken(): { token: string; expiresAt: string } {
  const exp = Date.now() + TOKEN_TTL_MS;
  const nonce = crypto.randomBytes(12).toString("hex");
  const payload = Buffer.from(JSON.stringify({ exp, nonce }), "utf-8").toString("base64url");
  const sig = crypto.createHmac("sha256", SERVER_TOKEN_SECRET).update(payload).digest("base64url");
  return {
    token: `${payload}.${sig}`,
    expiresAt: new Date(exp).toISOString(),
  };
}

function verifyAdminBearerToken(authHeader: string | undefined): boolean {
  if (!authHeader || typeof authHeader !== "string") return false;
  const match = authHeader.match(/^Bearer\s+([A-Za-z0-9_-]+)\.([A-Za-z0-9_-]+)$/);
  if (!match) return false;
  const payload = match[1];
  const providedSig = Buffer.from(match[2], "utf-8");
  const expectedSig = Buffer.from(
    crypto.createHmac("sha256", SERVER_TOKEN_SECRET).update(payload).digest("base64url"),
    "utf-8"
  );
  if (providedSig.length !== expectedSig.length) return false;
  if (!crypto.timingSafeEqual(providedSig, expectedSig)) return false;
  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf-8"));
    return typeof parsed?.exp === "number" && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

const EN_WEEKDAYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
const EN_WEEKDAYS_SHORT = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
const KN_WEEKDAYS = ["ಭಾನುವಾರ", "ಸೋಮವಾರ", "ಮಂಗಳವಾರ", "ಬುಧವಾರ", "ಗುರುವಾರ", "ಶುಕ್ರವಾರ", "ಶನಿವಾರ"];
const EN_MONTHS = [
  "january", "february", "march", "april", "may", "june",
  "july", "august", "september", "october", "november", "december",
];
const EN_MONTHS_SHORT = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
const KN_MONTHS = [
  "ಜನವರಿ", "ಫೆಬ್ರವರಿ", "ಮಾರ್ಚ್", "ಏಪ್ರಿಲ್", "ಮೇ", "ಜೂನ್",
  "ಜುಲೈ", "ಆಗಸ್ಟ್", "ಸೆಪ್ಟೆಂಬರ್", "ಅಕ್ಟೋಬರ್", "ನವೆಂಬರ್", "ಡಿಸೆಂಬರ್",
];

function buildServerLockTokens(utcMs: number, tzOffsetMinutes?: number): string[] {
  let d: Date;
  if (typeof tzOffsetMinutes === "number" && Number.isFinite(tzOffsetMinutes)) {
    const clamped = Math.max(-840, Math.min(840, Math.trunc(tzOffsetMinutes)));
    const shifted = new Date(utcMs - clamped * 60000);
    d = new Date(
      shifted.getUTCFullYear(),
      shifted.getUTCMonth(),
      shifted.getUTCDate(),
      shifted.getUTCHours(),
      shifted.getUTCMinutes(),
      0,
      0
    );
  } else {
    d = new Date(utcMs);
  }
  const dayNum = String(d.getDate());
  const dayPadded = dayNum.padStart(2, "0");
  const wkEn = EN_WEEKDAYS[d.getDay()];
  const wkShort = EN_WEEKDAYS_SHORT[d.getDay()];
  const wkKn = KN_WEEKDAYS[d.getDay()];
  const moEn = EN_MONTHS[d.getMonth()];
  const moShort = EN_MONTHS_SHORT[d.getMonth()];
  const moKn = KN_MONTHS[d.getMonth()];
  const yr = String(d.getFullYear());
  const yr2 = yr.slice(-2);
  const h24 = d.getHours();
  const h24Num = String(h24);
  const h24Pad = h24Num.padStart(2, "0");
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  const h12Num = String(h12);
  const h12Pad = h12Num.padStart(2, "0");
  const ampm = h24 >= 12 ? "pm" : "am";
  const mm = String(d.getMinutes()).padStart(2, "0");

  const timeVariants = Array.from(
    new Set([
      `${h24Pad}${mm}`,
      `${h24Num}${mm}`,
      `${h12Pad}${mm}`,
      `${h12Num}${mm}`,
      `${h12Pad}${mm}${ampm}`,
      `${h12Num}${mm}${ampm}`,
      `${h24Pad}${mm}${ampm}`,
      `${h24Num}${mm}${ampm}`,
    ])
  );
  const weekVariants = [wkEn, wkShort, wkKn];
  const monthVariants = [moEn, moShort, moKn];
  const yearVariants = [yr, yr2];
  const dayVariants = Array.from(new Set([dayNum, dayPadded]));

  const tokens = new Set<string>();
  for (const tv of timeVariants) {
    for (const yv of yearVariants) {
      for (const wv of weekVariants) {
        tokens.add(`${wv}${yv}${tv}`);
        tokens.add(`${yv}${wv}${tv}`);
        tokens.add(`${wv}${tv}${yv}`);
      }
      for (const dv of dayVariants) {
        tokens.add(`${dv}${yv}${tv}`);
        tokens.add(`${yv}${dv}${tv}`);
      }
      for (let i = 0; i < weekVariants.length; i++) {
        const wv = weekVariants[i];
        const mv = monthVariants[i];
        tokens.add(`${wv}${mv}${yv}${tv}`);
        for (const dv of dayVariants) {
          tokens.add(`${dv}${wv}${yv}${tv}`);
          tokens.add(`${wv}${dv}${yv}${tv}`);
          tokens.add(`${dv}${mv}${yv}${tv}`);
          tokens.add(`${mv}${dv}${yv}${tv}`);
          tokens.add(`${dv}${wv}${mv}${yv}${tv}`);
          tokens.add(`${wv}${dv}${mv}${yv}${tv}`);
          tokens.add(`${wv}${mv}${dv}${yv}${tv}`);
        }
      }
    }
  }
  return Array.from(tokens);
}

function safeCompareNormalized(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf-8");
  const bufB = Buffer.from(b, "utf-8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function verifyAdminPasswordInput(
  rawPassword: string,
  tzOffsetMinutes?: number,
  openedAtMs?: number
): boolean {
  const normalizedInput = rawPassword.trim().replace(/[\s:,._+/|·@-]/g, "").toLowerCase();
  if (!normalizedInput) return false;

  const nowMs = Date.now();
  const baseTimes = [nowMs];
  if (
    typeof openedAtMs === "number" &&
    Number.isFinite(openedAtMs) &&
    Math.abs(nowMs - openedAtMs) <= 15 * 60 * 1000
  ) {
    baseTimes.push(openedAtMs);
  }
  const offsetsMs = [0, -60000, -120000, -180000, 60000, 120000];
  const candidates = new Set<string>();
  for (const base of baseTimes) {
    for (const delta of offsetsMs) {
      for (const t of buildServerLockTokens(base + delta, tzOffsetMinutes)) candidates.add(t);
      for (const t of buildServerLockTokens(base + delta, undefined)) candidates.add(t);
    }
  }

  let matched = false;
  for (const candidate of candidates) {
    if (safeCompareNormalized(normalizedInput, candidate)) {
      matched = true;
    }
  }
  return matched;
}

// Explicit-origin CORS helper for authenticated endpoints (never emits '*')
function applyExplicitOriginCors(req: express.Request, res: express.Response) {
  const origin = req.headers.origin;
  if (origin && typeof origin === "string") {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
}

// Validation helpers for custom media storage (Images & MP4/WebM Animations)
const VALID_SLOT_KEY_RE = /^[a-z0-9_-]{2,80}__(?:hero|stanza__\d{1,4})$/;
const ALLOWED_MEDIA_MIME_TO_EXT: Record<string, string> = {
  "image/png": ".png",
  "image/jpeg": ".jpg",
  "image/jpg": ".jpg",
  "image/webp": ".webp",
  "image/gif": ".gif",
  "video/mp4": ".mp4",
  "video/webm": ".webm",
};
const MAX_CUSTOM_IMAGE_BYTES = 12 * 1024 * 1024; // 12 MB
const MAX_CUSTOM_VIDEO_BYTES = 30 * 1024 * 1024; // 30 MB
const RESOLVED_CUSTOM_MEDIA_ROOT = path.resolve(PUBLIC_CUSTOM_MEDIA_DIR);

// Serve uploaded audio files from /audio/* in both dev and prod with CORS for standalone embeds
app.use(
  "/audio",
  express.static(PUBLIC_AUDIO_DIR, {
    maxAge: "7d",
    setHeaders: (res) => {
      res.setHeader("Access-Control-Allow-Origin", "*");
    },
  })
);

// Serve extracted optimized deity art & uploaded assets with caching & CORS for standalone embeds
const PUBLIC_DEITY_ART_DIR = path.join(__dirname, "public", "deity-art");
app.use(
  "/deity-art",
  express.static(PUBLIC_DEITY_ART_DIR, {
    maxAge: "7d",
    setHeaders: (res) => {
      res.setHeader("Access-Control-Allow-Origin", "*");
    },
  })
);
const PUBLIC_ASSETS_DIR = path.join(__dirname, "public", "assets");
app.use(
  "/assets",
  express.static(PUBLIC_ASSETS_DIR, {
    maxAge: "7d",
    setHeaders: (res) => {
      res.setHeader("Access-Control-Allow-Origin", "*");
    },
  })
);
interface EmbedPackCacheEntry {
  mtimeMs: number;
  size: number;
  etag: string;
  gzipBuf: Buffer;
}
const embedPackCache = new Map<string, EmbedPackCacheEntry>();
const embedPackInFlight = new Map<string, Promise<EmbedPackCacheEntry>>();

const loadEmbedPackGzip = (fileName: string, packPath: string, stat: fs.Stats): Promise<EmbedPackCacheEntry> => {
  const etag = `W/"${stat.size.toString(16)}-${Math.floor(stat.mtimeMs).toString(16)}"`;
  const cached = embedPackCache.get(fileName);
  if (cached && cached.mtimeMs === stat.mtimeMs && cached.size === stat.size) {
    return Promise.resolve(cached);
  }
  const existing = embedPackInFlight.get(fileName);
  if (existing) {
    return existing;
  }
  const job = fs.promises
    .readFile(packPath)
    .then(
      (rawBuf) =>
        new Promise<Buffer>((resolve, reject) => {
          zlib.gzip(rawBuf, { level: 1 }, (err, compressed) => {
            if (err) reject(err);
            else resolve(compressed);
          });
        })
    )
    .then((gzipBuf) => {
      const entry: EmbedPackCacheEntry = {
        mtimeMs: stat.mtimeMs,
        size: stat.size,
        etag,
        gzipBuf,
      };
      embedPackCache.set(fileName, entry);
      embedPackInFlight.delete(fileName);
      return entry;
    })
    .catch((err) => {
      embedPackInFlight.delete(fileName);
      throw err;
    });
  embedPackInFlight.set(fileName, job);
  return job;
};

const sendEmbedPack = (fileName: string) => async (req: express.Request, res: express.Response) => {
  const packPath = path.join(__dirname, "public", fileName);
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Cache-Control", "public, max-age=604800");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Vary", "Accept-Encoding");
  try {
    const stat = await fs.promises.stat(packPath);
    const etag = `W/"${stat.size.toString(16)}-${Math.floor(stat.mtimeMs).toString(16)}"`;
    res.setHeader("ETag", etag);
    const ifNoneMatch = req.headers["if-none-match"];
    if (ifNoneMatch && (ifNoneMatch === etag || String(ifNoneMatch).split(",").map((s) => s.trim()).includes(etag))) {
      res.status(304).end();
      return;
    }
    const acceptEncoding = String(req.headers["accept-encoding"] || "");
    if (acceptEncoding.includes("gzip")) {
      const entry = await loadEmbedPackGzip(fileName, packPath, stat);
      res.setHeader("Content-Encoding", "gzip");
      res.setHeader("Content-Length", String(entry.gzipBuf.length));
      res.end(entry.gzipBuf);
    } else {
      res.sendFile(packPath);
    }
  } catch (err: any) {
    if (err?.code === "ENOENT") {
      res.json({});
      return;
    }
    console.error(`Error serving embed pack ${fileName}:`, err);
    if (!res.headersSent) res.status(500).json({ error: "Failed to load media pack" });
    else res.destroy();
  }
};
app.get("/hcmm-embed-images-1.json", sendEmbedPack("hcmm-embed-images-1.json"));
app.get("/hcmm-embed-images-2.json", sendEmbedPack("hcmm-embed-images-2.json"));
app.get("/hcmm-embed-images-3.json", sendEmbedPack("hcmm-embed-images-3.json"));
app.get("/hcmm-embed-videos.json", sendEmbedPack("hcmm-embed-videos.json"));

const MEDIA_ZIP_PATH = "/tmp/nitya-pathana-media-v52.zip";
let mediaZipCacheSig = "";
let mediaZipInFlight: Promise<string> | null = null;

const buildMediaZipIfNeeded = async (): Promise<string> => {
  const packNames = [
    "hcmm-embed-images-1.json",
    "hcmm-embed-images-2.json",
    "hcmm-embed-images-3.json",
    "hcmm-embed-videos.json",
  ];
  const packPaths = packNames.map((n) => path.join(__dirname, "public", n));
  const stats = await Promise.all(packPaths.map((p) => fs.promises.stat(p)));
  const sig = stats.map((s) => `${s.size}:${Math.floor(s.mtimeMs)}`).join("|");
  if (mediaZipCacheSig === sig && fs.existsSync(MEDIA_ZIP_PATH)) {
    return MEDIA_ZIP_PATH;
  }
  if (mediaZipInFlight) return mediaZipInFlight;

  const pyScript = `
import base64, json, os, sys, zipfile
out_path = sys.argv[1]
pack_paths = sys.argv[2:]
tmp_path = out_path + ".tmp"
written = 0
with zipfile.ZipFile(tmp_path, "w", compression=zipfile.ZIP_STORED) as zf:
    zf.writestr(
        "UPLOAD_INSTRUCTIONS.txt",
        "Nitya Pathana Media Pack (352 crisp HD WebP images + 3 HD MP4 videos, ~29 MB)\\n\\n"
        "1. Unzip this archive.\\n"
        "2. Upload both folders (deity-art/ and assets/) into a folder on your website domain,\\n"
        "   for example: https://www.himanthacmm.com/nitya-media/\\n"
        "   (keeping the exact filenames and subfolders untouched).\\n"
        "3. Back in the HIMANTH Portal inside Nitya Pathana, enter that folder URL,\\n"
        "   click Copy Fast Hosted HTML (~500 KB), and paste it into your website HTML box.\\n"
    )
    for pp in pack_paths:
        with open(pp, "r", encoding="utf-8") as fh:
            data = json.load(fh)
        for key, uri in data.items():
            if not isinstance(key, str) or not isinstance(uri, str):
                continue
            rel = key.lstrip("/")
            if ".." in rel.split("/") or not (rel.startswith("deity-art/") or rel.startswith("assets/aistudio/")):
                continue
            comma = uri.find(",")
            if comma < 0:
                continue
            raw = base64.b64decode(uri[comma + 1:])
            zf.writestr(rel, raw)
            written += 1
os.replace(tmp_path, out_path)
print(written)
`;

  mediaZipInFlight = new Promise<string>((resolve, reject) => {
    const child = spawn("python3", ["-c", pyScript, MEDIA_ZIP_PATH, ...packPaths], {
      stdio: ["ignore", "pipe", "pipe"],
    });
    let stderr = "";
    child.stderr.on("data", (chunk) => {
      stderr += String(chunk);
    });
    child.on("error", (err) => {
      mediaZipInFlight = null;
      reject(err);
    });
    child.on("close", (code) => {
      mediaZipInFlight = null;
      if (code === 0 && fs.existsSync(MEDIA_ZIP_PATH)) {
        mediaZipCacheSig = sig;
        resolve(MEDIA_ZIP_PATH);
      } else {
        reject(new Error(`Media zip generation failed (${code}): ${stderr.slice(0, 300)}`));
      }
    });
  });

  return mediaZipInFlight;
};

// GET /api/download-media-zip — downloads all 352 optimized WebP images + 3 MP4 videos (~29 MB) for domain hosting
app.get("/api/download-media-zip", async (req, res) => {
  applyExplicitOriginCors(req, res);
  try {
    const zipPath = await buildMediaZipIfNeeded();
    const stat = await fs.promises.stat(zipPath);
    res.setHeader("Content-Type", "application/zip");
    res.setHeader("Content-Disposition", 'attachment; filename="nitya-pathana-media.zip"');
    res.setHeader("Content-Length", String(stat.size));
    res.setHeader("Cache-Control", "private, max-age=3600");
    fs.createReadStream(zipPath).pipe(res);
  } catch (err) {
    console.error("Error generating media zip:", err);
    if (!res.headersSent) {
      res.status(500).json({ error: "Failed to build media zip archive" });
    }
  }
});

// POST /api/admin/unlock — verifies passcode/live token & issues signed HMAC Bearer token
app.options("/api/admin/unlock", (req, res) => {
  applyExplicitOriginCors(req, res);
  res.status(204).end();
});
app.post("/api/admin/unlock", (req, res) => {
  applyExplicitOriginCors(req, res);
  try {
    const { password, tzOffsetMinutes, openedAtMs } = req.body || {};
    if (typeof password !== "string" || !password.trim()) {
      res.status(400).json({ error: "Password is required" });
      return;
    }
    if (!verifyAdminPasswordInput(password, tzOffsetMinutes, openedAtMs)) {
      res.status(401).json({ error: "Invalid password" });
      return;
    }
    const issued = issueAdminBearerToken();
    res.json({ success: true, ...issued });
  } catch (err) {
    console.error("Error in /api/admin/unlock:", err);
    res.status(500).json({ error: "Authentication error" });
  }
});

// GET /api/custom-media — public read for all visitors across devices & Wix embeds
app.get("/api/custom-media", (_req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Cache-Control", "no-store");
  const store = readPersistedStore();
  res.json({
    customMediaMap: store.customMediaMap,
    hiddenDefaultSlots: store.hiddenDefaultSlots,
  });
});

// GET /api/custom-media-bundle — returns customMediaMap + hiddenDefaultSlots + inline data URIs for standalone HTML export
app.get("/api/custom-media-bundle", (_req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Cache-Control", "no-store");
  const store = readPersistedStore();
  const inlineDataByUrl: Record<string, string> = {};
  const extToMime: Record<string, string> = {
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".gif": "image/gif",
    ".mp4": "video/mp4",
    ".webm": "video/webm",
  };
  for (const list of Object.values(store.customMediaMap)) {
    if (!Array.isArray(list)) continue;
    for (const item of list) {
      if (!item?.url || !item.fileName || inlineDataByUrl[item.url]) continue;
      const safeName = path.basename(item.fileName);
      const targetPath = path.resolve(RESOLVED_CUSTOM_MEDIA_ROOT, safeName);
      if (!targetPath.startsWith(RESOLVED_CUSTOM_MEDIA_ROOT + path.sep)) continue;
      try {
        if (fs.existsSync(targetPath)) {
          const ext = path.extname(safeName).toLowerCase();
          const mime = extToMime[ext] || "image/png";
          const b64 = fs.readFileSync(targetPath).toString("base64");
          inlineDataByUrl[item.url] = `data:${mime};base64,${b64}`;
        }
      } catch {
        // ignore missing individual file
      }
    }
  }
  res.json({
    customMediaMap: store.customMediaMap,
    hiddenDefaultSlots: store.hiddenDefaultSlots,
    inlineDataByUrl,
  });
});

// OPTIONS /api/custom-media
app.options("/api/custom-media", (req, res) => {
  applyExplicitOriginCors(req, res);
  res.status(204).end();
});

// POST /api/custom-media — password-protected upload (images & MP4/WebM animations) saved to /public/assets/custom-media + mantras-store.json
app.post("/api/custom-media", (req, res) => {
  applyExplicitOriginCors(req, res);
  if (!verifyAdminBearerToken(req.headers.authorization)) {
    res.status(401).json({ error: "Admin password unlock required" });
    return;
  }
  try {
    const { slotKey, base64DataUrl, caption } = req.body || {};
    if (typeof slotKey !== "string" || !VALID_SLOT_KEY_RE.test(slotKey)) {
      res.status(400).json({ error: "Invalid slotKey format" });
      return;
    }
    if (typeof base64DataUrl !== "string") {
      res.status(400).json({ error: "Media data URL is required" });
      return;
    }
    const matches = base64DataUrl.match(
      /^data:(image\/(?:png|jpeg|jpg|webp|gif)|video\/(?:mp4|webm));base64,([A-Za-z0-9+/=]+)$/i
    );
    if (!matches) {
      res.status(400).json({
        error: "Unsupported media format (PNG, JPEG, WebP, GIF, MP4, WebM only)",
      });
      return;
    }
    const mime = matches[1].toLowerCase();
    const ext = ALLOWED_MEDIA_MIME_TO_EXT[mime];
    if (!ext) {
      res.status(400).json({ error: "Disallowed MIME type" });
      return;
    }
    const buffer = Buffer.from(matches[2], "base64");
    const isVideo = mime.startsWith("video/");
    const maxBytes = isVideo ? MAX_CUSTOM_VIDEO_BYTES : MAX_CUSTOM_IMAGE_BYTES;
    if (buffer.length === 0 || buffer.length > maxBytes) {
      res.status(400).json({
        error: isVideo ? "Video exceeds 30 MB limit" : "Image exceeds 12 MB limit",
      });
      return;
    }

    const id = crypto.randomUUID();
    const savedFileName = `${id}${ext}`;
    const targetPath = path.resolve(RESOLVED_CUSTOM_MEDIA_ROOT, savedFileName);
    if (!targetPath.startsWith(RESOLVED_CUSTOM_MEDIA_ROOT + path.sep)) {
      res.status(400).json({ error: "Invalid target file path" });
      return;
    }

    fs.writeFileSync(targetPath, buffer);
    const cleanCaption =
      typeof caption === "string" ? caption.trim().slice(0, 140) : "";

    const entry: CustomMediaItem = {
      id,
      url: `/assets/custom-media/${savedFileName}`,
      fileName: savedFileName,
      ...(cleanCaption ? { caption: cleanCaption } : {}),
      createdAt: new Date().toISOString(),
    };

    const store = readPersistedStore();
    const currentList = Array.isArray(store.customMediaMap[slotKey])
      ? store.customMediaMap[slotKey]
      : [];
    store.customMediaMap[slotKey] = [...currentList, entry];
    writePersistedStore(store);

    res.json({
      success: true,
      slotKey,
      entry,
      customMediaMap: store.customMediaMap,
      hiddenDefaultSlots: store.hiddenDefaultSlots,
    });
  } catch (err: any) {
    console.error("Error in POST /api/custom-media:", err);
    res.status(500).json({ error: "Failed to save custom media" });
  }
});

// DELETE /api/custom-media — password-protected removal
app.delete("/api/custom-media", (req, res) => {
  applyExplicitOriginCors(req, res);
  if (!verifyAdminBearerToken(req.headers.authorization)) {
    res.status(401).json({ error: "Admin password unlock required" });
    return;
  }
  try {
    const slotKey =
      typeof req.body?.slotKey === "string"
        ? req.body.slotKey
        : typeof req.query?.slotKey === "string"
        ? req.query.slotKey
        : "";
    const imageId =
      typeof req.body?.imageId === "string"
        ? req.body.imageId
        : typeof req.query?.imageId === "string"
        ? req.query.imageId
        : "";

    if (!VALID_SLOT_KEY_RE.test(slotKey) || !/^[a-f0-9-]{8,64}$/i.test(imageId)) {
      res.status(400).json({ error: "Valid slotKey and imageId are required" });
      return;
    }

    const store = readPersistedStore();
    const list = Array.isArray(store.customMediaMap[slotKey])
      ? store.customMediaMap[slotKey]
      : [];
    const target = list.find((item) => item.id === imageId);
    if (!target) {
      res.status(404).json({ error: "Custom media item not found" });
      return;
    }

    const nextList = list.filter((item) => item.id !== imageId);
    if (nextList.length === 0) {
      delete store.customMediaMap[slotKey];
    } else {
      store.customMediaMap[slotKey] = nextList;
    }
    writePersistedStore(store);

    const safeFileName = path.basename(target.fileName || "");
    if (/^[a-f0-9-]{8,64}\.(png|jpg|jpeg|webp|gif|mp4|webm)$/i.test(safeFileName)) {
      const targetPath = path.resolve(RESOLVED_CUSTOM_MEDIA_ROOT, safeFileName);
      if (targetPath.startsWith(RESOLVED_CUSTOM_MEDIA_ROOT + path.sep) && fs.existsSync(targetPath)) {
        try {
          fs.unlinkSync(targetPath);
        } catch {
          // ignore unlink error if file already missing
        }
      }
    }

    res.json({
      success: true,
      slotKey,
      imageId,
      customMediaMap: store.customMediaMap,
      hiddenDefaultSlots: store.hiddenDefaultSlots,
    });
  } catch (err) {
    console.error("Error in DELETE /api/custom-media:", err);
    res.status(500).json({ error: "Failed to remove custom media" });
  }
});

// OPTIONS /api/default-media-visibility
app.options("/api/default-media-visibility", (req, res) => {
  applyExplicitOriginCors(req, res);
  res.status(204).end();
});

// POST /api/default-media-visibility — password-protected toggle to hide/restore built-in default media on a slot
app.post("/api/default-media-visibility", (req, res) => {
  applyExplicitOriginCors(req, res);
  if (!verifyAdminBearerToken(req.headers.authorization)) {
    res.status(401).json({ error: "Admin password unlock required" });
    return;
  }
  try {
    const { slotKey, hidden } = req.body || {};
    if (typeof slotKey !== "string" || !VALID_SLOT_KEY_RE.test(slotKey)) {
      res.status(400).json({ error: "Invalid slotKey format" });
      return;
    }
    if (typeof hidden !== "boolean") {
      res.status(400).json({ error: "Boolean hidden flag is required" });
      return;
    }

    const store = readPersistedStore();
    if (hidden) {
      store.hiddenDefaultSlots[slotKey] = true;
    } else {
      delete store.hiddenDefaultSlots[slotKey];
    }
    writePersistedStore(store);

    res.json({
      success: true,
      slotKey,
      hidden,
      hiddenDefaultSlots: store.hiddenDefaultSlots,
    });
  } catch (err) {
    console.error("Error in POST /api/default-media-visibility:", err);
    res.status(500).json({ error: "Failed to update default media visibility" });
  }
});

// OPTIONS & POST /api/custom-media/reorder — password-protected carousel reorder
app.options("/api/custom-media/reorder", (req, res) => {
  applyExplicitOriginCors(req, res);
  res.status(204).end();
});
app.post("/api/custom-media/reorder", (req, res) => {
  applyExplicitOriginCors(req, res);
  if (!verifyAdminBearerToken(req.headers.authorization)) {
    res.status(401).json({ error: "Admin password unlock required" });
    return;
  }
  try {
    const { slotKey, imageId, direction } = req.body || {};
    if (
      typeof slotKey !== "string" ||
      !VALID_SLOT_KEY_RE.test(slotKey) ||
      typeof imageId !== "string" ||
      !/^[a-f0-9-]{8,64}$/i.test(imageId) ||
      (direction !== "left" && direction !== "right")
    ) {
      res.status(400).json({ error: "Valid slotKey, imageId, and direction required" });
      return;
    }
    const store = readPersistedStore();
    const list = Array.isArray(store.customMediaMap[slotKey])
      ? [...store.customMediaMap[slotKey]]
      : [];
    const idx = list.findIndex((item) => item.id === imageId);
    if (idx === -1) {
      res.status(404).json({ error: "Media item not found" });
      return;
    }
    const targetIdx = direction === "left" ? idx - 1 : idx + 1;
    if (targetIdx >= 0 && targetIdx < list.length) {
      const tmp = list[idx];
      list[idx] = list[targetIdx];
      list[targetIdx] = tmp;
      store.customMediaMap[slotKey] = list;
      writePersistedStore(store);
    }
    res.json({
      success: true,
      slotKey,
      customMediaMap: store.customMediaMap,
      hiddenDefaultSlots: store.hiddenDefaultSlots,
    });
  } catch (err) {
    console.error("Error in POST /api/custom-media/reorder:", err);
    res.status(500).json({ error: "Failed to reorder media" });
  }
});

// OPTIONS & POST /api/custom-media/caption — password-protected caption update
app.options("/api/custom-media/caption", (req, res) => {
  applyExplicitOriginCors(req, res);
  res.status(204).end();
});
app.post("/api/custom-media/caption", (req, res) => {
  applyExplicitOriginCors(req, res);
  if (!verifyAdminBearerToken(req.headers.authorization)) {
    res.status(401).json({ error: "Admin password unlock required" });
    return;
  }
  try {
    const { slotKey, imageId, caption } = req.body || {};
    if (
      typeof slotKey !== "string" ||
      !VALID_SLOT_KEY_RE.test(slotKey) ||
      typeof imageId !== "string" ||
      !/^[a-f0-9-]{8,64}$/i.test(imageId)
    ) {
      res.status(400).json({ error: "Valid slotKey and imageId required" });
      return;
    }
    const store = readPersistedStore();
    const list = Array.isArray(store.customMediaMap[slotKey])
      ? [...store.customMediaMap[slotKey]]
      : [];
    const idx = list.findIndex((item) => item.id === imageId);
    if (idx === -1) {
      res.status(404).json({ error: "Media item not found" });
      return;
    }
    const cleanCaption =
      typeof caption === "string" ? caption.trim().slice(0, 240) : "";
    const updated = { ...list[idx] };
    if (cleanCaption) updated.caption = cleanCaption;
    else delete updated.caption;
    list[idx] = updated;
    store.customMediaMap[slotKey] = list;
    writePersistedStore(store);
    res.json({
      success: true,
      slotKey,
      customMediaMap: store.customMediaMap,
      hiddenDefaultSlots: store.hiddenDefaultSlots,
    });
  } catch (err) {
    console.error("Error in POST /api/custom-media/caption:", err);
    res.status(500).json({ error: "Failed to update caption" });
  }
});

// OPTIONS & POST /api/mantras-override — password-protected mantra edit override
app.options("/api/mantras-override", (req, res) => {
  applyExplicitOriginCors(req, res);
  res.status(204).end();
});
app.post("/api/mantras-override", (req, res) => {
  applyExplicitOriginCors(req, res);
  if (!verifyAdminBearerToken(req.headers.authorization)) {
    res.status(401).json({ error: "Admin password unlock required" });
    return;
  }
  try {
    const { mantraId, override } = req.body || {};
    if (typeof mantraId !== "string" || !/^[a-z0-9_-]{2,80}$/i.test(mantraId)) {
      res.status(400).json({ error: "Valid mantraId required" });
      return;
    }
    const store = readPersistedStore();
    if (override === null) {
      delete store.mantraOverrides[mantraId];
    } else if (override && typeof override === "object") {
      store.mantraOverrides[mantraId] = override;
    } else {
      res.status(400).json({ error: "Override object or null required" });
      return;
    }
    writePersistedStore(store);
    res.json({
      success: true,
      mantraId,
      mantraOverrides: store.mantraOverrides,
    });
  } catch (err) {
    console.error("Error in POST /api/mantras-override:", err);
    res.status(500).json({ error: "Failed to save mantra override" });
  }
});

// OPTIONS & POST /api/tab-assignments — password-protected Main Tab -> Sub-Tab mapping
app.options("/api/tab-assignments", (req, res) => {
  applyExplicitOriginCors(req, res);
  res.status(204).end();
});
app.post("/api/tab-assignments", (req, res) => {
  applyExplicitOriginCors(req, res);
  if (!verifyAdminBearerToken(req.headers.authorization)) {
    res.status(401).json({ error: "Admin password unlock required" });
    return;
  }
  try {
    const { tabAssignments } = req.body || {};
    if (!tabAssignments || typeof tabAssignments !== "object" || Array.isArray(tabAssignments)) {
      res.status(400).json({ error: "Valid tabAssignments object required" });
      return;
    }
    const clean: Record<string, string[]> = {};
    for (const [k, v] of Object.entries(tabAssignments)) {
      if (!/^[a-z0-9_-]{2,64}$/i.test(k) || !Array.isArray(v)) continue;
      clean[k] = v.filter((id): id is string => typeof id === "string" && id.length <= 100);
    }
    const store = readPersistedStore();
    store.tabAssignments = clean;
    writePersistedStore(store);
    res.json({
      success: true,
      tabAssignments: store.tabAssignments,
    });
  } catch (err) {
    console.error("Error in POST /api/tab-assignments:", err);
    res.status(500).json({ error: "Failed to save tab assignments" });
  }
});

function getGenAIClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured on the server.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

let cachedTtsAi: GoogleGenAI | null = null;
function getTtsGenAIClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured on the server.");
  }
  if (!cachedTtsAi) {
    cachedTtsAi = new GoogleGenAI({
      apiKey,
      apiVersion: "v1beta",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return cachedTtsAi;
}

// GET /api/mantras-state
// Returns persistent audio mappings, custom mantras, and custom media for ALL visitors opening the page
app.get("/api/mantras-state", (_req, res) => {
  const store = readPersistedStore();
  let availableFiles: string[] = [];
  try {
    availableFiles = fs
      .readdirSync(PUBLIC_AUDIO_DIR)
      .filter((f) => /\.(mp3|wav|ogg|m4a|aac|webm)$/i.test(f))
      .map((f) => `/audio/${f}`);
  } catch {
    availableFiles = [];
  }
  res.json({
    audioMap: store.audioMap,
    customMantras: store.customMantras,
    customMediaMap: store.customMediaMap,
    hiddenDefaultSlots: store.hiddenDefaultSlots,
    mantraOverrides: store.mantraOverrides,
    tabAssignments: store.tabAssignments,
    serverAudioFiles: availableFiles,
  });
});

// POST /api/mantras-audio
// Saves either an uploaded audio file into /public/audio/ OR a website editor folder path for a mantra
// so it remains permanently in the page for everyone who opens it
app.post("/api/mantras-audio", (req, res) => {
  try {
    const { mantraId, folderPath, fileName, base64DataUrl } = req.body;
    if (!mantraId || typeof mantraId !== "string") {
      res.status(400).json({ error: "mantraId is required" });
      return;
    }

    const store = readPersistedStore();

    // Case 1: User uploaded a file from their computer/website folder to be hosted permanently on the server
    if (base64DataUrl && typeof base64DataUrl === "string") {
      const matches = base64DataUrl.match(/^data:([^;]+);base64,(.+)$/);
      if (!matches) {
        res.status(400).json({ error: "Invalid audio data URL format" });
        return;
      }
      const base64Data = matches[2];
      const buffer = Buffer.from(base64Data, "base64");

      const extMatch = (fileName || "chant.mp3").match(/\.(mp3|wav|ogg|m4a|aac|webm)$/i);
      const ext = extMatch ? extMatch[0].toLowerCase() : ".mp3";
      const cleanBase = (fileName || mantraId)
        .replace(/\.[^/.]+$/, "")
        .replace(/[^a-zA-Z0-9_-]/g, "-")
        .toLowerCase()
        .slice(0, 60);

      const savedFileName = `${mantraId}-${cleanBase}${ext}`;
      const filePath = path.join(PUBLIC_AUDIO_DIR, savedFileName);
      fs.writeFileSync(filePath, buffer);

      const publicUrl = `/audio/${savedFileName}`;
      store.audioMap[mantraId] = {
        audioUrl: publicUrl,
        fileName: savedFileName,
        sourceType: "server_file",
        updatedAt: new Date().toISOString(),
      };
      writePersistedStore(store);

      res.json({
        success: true,
        mantraId,
        audioEntry: store.audioMap[mantraId],
      });
      return;
    }

    // Case 2: User provided a direct path from their website editor folder (e.g. "audio/ganesha.mp3" or "/audio/shiva.mp3")
    if (typeof folderPath === "string") {
      const trimmed = folderPath.trim();
      if (!trimmed) {
        delete store.audioMap[mantraId];
        writePersistedStore(store);
        res.json({ success: true, mantraId, audioEntry: null });
        return;
      }

      store.audioMap[mantraId] = {
        audioUrl: trimmed,
        fileName: trimmed.split("/").pop() || trimmed,
        sourceType: "folder_path",
        updatedAt: new Date().toISOString(),
      };
      writePersistedStore(store);

      res.json({
        success: true,
        mantraId,
        audioEntry: store.audioMap[mantraId],
      });
      return;
    }

    res.status(400).json({ error: "Provide either base64DataUrl or folderPath" });
  } catch (error: any) {
    console.error("Error saving mantra audio:", error);
    res.status(500).json({ error: error?.message || "Failed to save mantra audio" });
  }
});

// POST /api/mantras-custom
// Persists newly added mantras on the server so all visitors can view them
app.post("/api/mantras-custom", (req, res) => {
  try {
    const { mantra } = req.body;
    if (!mantra || !mantra.id) {
      res.status(400).json({ error: "Valid mantra object is required" });
      return;
    }
    const store = readPersistedStore();
    const existsIdx = store.customMantras.findIndex((m) => m.id === mantra.id);
    if (existsIdx >= 0) {
      store.customMantras[existsIdx] = mantra;
    } else {
      store.customMantras.push(mantra);
    }
    writePersistedStore(store);
    res.json({ success: true, customMantras: store.customMantras });
  } catch (error: any) {
    console.error("Error saving custom mantra:", error);
    res.status(500).json({ error: error?.message || "Failed to persist custom mantra" });
  }
});

// POST /api/gemini/translate-mantra
app.post("/api/gemini/translate-mantra", async (req, res) => {
  try {
    const { title, sourceText, meaningText, targetLanguages, deity } = req.body;
    if (!sourceText || typeof sourceText !== "string") {
      res.status(400).json({ error: "sourceText is required" });
      return;
    }

    const ai = getGenAIClient();
    const langs =
      Array.isArray(targetLanguages) && targetLanguages.length > 0
        ? targetLanguages
        : ["kn", "sa", "hi", "en", "te", "ta", "ml", "mr"];

    const prompt = `You are an expert Vedic Sanskrit, Kannada, and Indian scripture scholar.
Given the following Hindu mantra/stotra:
Title: ${title || "Sacred Mantra"}
Deity: ${deity || "Divine"}
Source Mantra Text:
${sourceText}

${meaningText ? `Provided Meaning/Notes:\n${meaningText}` : "Please also generate a clear, accurate devotional meaning and significance (ಅರ್ಥ ಮತ್ತು ಮಹತ್ವ) for this mantra."}

Task:
1. Accurately transliterate the Mantra Text into the scripts of these language codes: ${langs.join(", ")}
   - "kn": Kannada script (ಕನ್ನಡ)
   - "sa": Sanskrit Devanagari script (संस्कृतम्)
   - "hi": Hindi Devanagari script (हिन्दी)
   - "en": English IAST / readable phonetic transliteration
   - "te": Telugu script (తెలుగు)
   - "ta": Tamil script (தமிழ்)
   - "ml": Malayalam script (മലയാളം)
   - "mr": Marathi Balbodh script (मराठी)
2. Translate the Meaning & Significance (ಭಾವಾರ್ಥ / Meaning) into Kannada ("kn"), Sanskrit/Hindi ("hi"), English ("en"), Telugu ("te"), Tamil ("ta"), Malayalam ("ml"), and Marathi ("mr").
3. Provide the translated Title in Kannada ("titleKn"), Sanskrit/Hindi ("titleSa"), and English ("titleEn").`;

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: prompt,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            titleKn: { type: Type.STRING },
            titleSa: { type: Type.STRING },
            titleEn: { type: Type.STRING },
            scripts: {
              type: Type.OBJECT,
              properties: {
                kn: { type: Type.STRING },
                sa: { type: Type.STRING },
                hi: { type: Type.STRING },
                en: { type: Type.STRING },
                te: { type: Type.STRING },
                ta: { type: Type.STRING },
                ml: { type: Type.STRING },
                mr: { type: Type.STRING },
              },
            },
            meanings: {
              type: Type.OBJECT,
              properties: {
                kn: { type: Type.STRING },
                sa: { type: Type.STRING },
                hi: { type: Type.STRING },
                en: { type: Type.STRING },
                te: { type: Type.STRING },
                ta: { type: Type.STRING },
                ml: { type: Type.STRING },
                mr: { type: Type.STRING },
              },
            },
            benefitsKn: { type: Type.STRING },
            benefitsEn: { type: Type.STRING },
          },
        },
      },
    });

    const parsed = JSON.parse((response.text ?? "{}").trim());
    res.json(parsed);
  } catch (error: any) {
    console.error("Error in /api/gemini/translate-mantra:", error);
    res.status(500).json({
      error: error?.message || "Failed to translate mantra via Gemini API.",
    });
  }
});

// POST /api/gemini/translate-single-language
app.post("/api/gemini/translate-single-language", async (req, res) => {
  try {
    const { title, kannadaText, kannadaMeaning, targetLangCode, targetLangName } = req.body;
    if (!kannadaText || !targetLangName) {
      res.status(400).json({ error: "kannadaText and targetLangName are required" });
      return;
    }

    const ai = getGenAIClient();
    const prompt = `Transliterate the following sacred mantra from Kannada script into ${targetLangName} (${targetLangCode}) script, preserving the exact Vedic/Sanskrit/Kannada pronunciation and verse breaks. Also translate the meaning into ${targetLangName}.

Mantra Title: ${title}
Mantra Text (Kannada):
${kannadaText}

Meaning (Kannada):
${kannadaMeaning}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: prompt,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            translatedTitle: { type: Type.STRING },
            transliteratedMantra: { type: Type.STRING },
            translatedMeaning: { type: Type.STRING },
          },
        },
      },
    });

    const parsed = JSON.parse((response.text ?? "{}").trim());
    res.json(parsed);
  } catch (error: any) {
    console.error("Error in /api/gemini/translate-single-language:", error);
    res.status(500).json({
      error: error?.message || "Failed to transliterate mantra.",
    });
  }
});

// POST /api/gemini/tts
app.post("/api/gemini/tts", async (req, res) => {
  try {
    const { text, voiceName = "Kore" } = req.body;
    if (!text || typeof text !== "string") {
      res.status(400).json({ error: "text is required" });
      return;
    }

    const ttsAi = getTtsGenAIClient();
    const trimmedText = text.slice(0, 1800);

    const response = await ttsAi.models.generateContent({
      model: "gemini-3.8-flash-lite-tts",
      contents: [
        {
          role: "user",
          parts: [
            {
              text: trimmedText,
              speechMetadata: {
                style: "Reverent, calm, clear Vedic Sanskrit and Kannada devotional chanting cadence",
              },
            },
          ],
        },
      ],
      config: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName },
          },
        },
      },
    });

    const base64Audio =
      response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) {
      res.status(500).json({ error: "No audio returned from TTS model" });
      return;
    }

    res.json({
      audioDataUrl: `data:audio/wav;base64,${base64Audio}`,
    });
  } catch (error: any) {
    console.error("Error in /api/gemini/tts:", error);
    res.status(500).json({
      error: error?.message || "Failed to generate speech audio.",
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        allowedHosts: true,
        cors: true,
        fs: { strict: false },
      },
      appType: "spa",
    });
    app.use((req, res, next) => {
      if (
        req.method === "GET" &&
        !req.path.startsWith("/deity-art/") &&
        !req.path.startsWith("/assets/") &&
        !req.path.startsWith("/audio/") &&
        !req.path.endsWith(".json")
      ) {
        const origSetHeader = res.setHeader.bind(res);
        res.setHeader = ((name: string, value: any) => {
          if (name.toLowerCase() === "cache-control") {
            return origSetHeader(name, "no-store, no-cache, must-revalidate, max-age=0");
          }
          return origSetHeader(name, value);
        }) as typeof res.setHeader;
        origSetHeader("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0");
        origSetHeader("Pragma", "no-cache");
      }
      next();
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Nitya Pathana server running on http://localhost:${PORT}`);
  });
}

startServer();
