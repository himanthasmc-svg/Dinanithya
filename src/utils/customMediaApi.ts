import { useEffect, useState } from "react";

export interface CustomMediaItem {
  id: string;
  url: string;
  fileName: string;
  caption?: string;
  createdAt: string;
}

export type CustomMediaMap = Record<string, CustomMediaItem[]>;
export type HiddenDefaultSlotsMap = Record<string, boolean>;

let mediaMapState: CustomMediaMap = {};
let hiddenDefaultSlotsState: HiddenDefaultSlotsMap = {};
let adminBearerToken: string | null = null;
let adminTokenExpiresAtMs = 0;

const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((fn) => {
    try {
      fn();
    } catch {
      // ignore listener errors
    }
  });
}

export function customMediaSlotKey(
  mantraId: string,
  target: "hero" | number
): string {
  const safeId =
    (mantraId || "mantra")
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, "-")
      .slice(0, 80) || "mantra";
  const padded = safeId.length < 2 ? `${safeId}-id` : safeId;
  if (target === "hero") {
    return `${padded}__hero`;
  }
  const idx = Math.max(0, Math.min(9999, Math.trunc(target)));
  return `${padded}__stanza__${idx}`;
}

export function getCustomMediaMapSnapshot(): CustomMediaMap {
  return mediaMapState;
}

export function getHiddenDefaultSlotsSnapshot(): HiddenDefaultSlotsMap {
  return hiddenDefaultSlotsState;
}

export function setCustomMediaMapSnapshot(next: CustomMediaMap) {
  mediaMapState = next && typeof next === "object" ? { ...next } : {};
  notifyListeners();
}

export function setHiddenDefaultSlotsSnapshot(next: HiddenDefaultSlotsMap) {
  const clean: HiddenDefaultSlotsMap = {};
  if (next && typeof next === "object") {
    for (const [k, v] of Object.entries(next)) {
      if (v === true) clean[k] = true;
    }
  }
  hiddenDefaultSlotsState = clean;
  notifyListeners();
}

export function setCustomMediaStateSnapshot(
  nextMedia?: CustomMediaMap,
  nextHidden?: HiddenDefaultSlotsMap
) {
  if (nextMedia && typeof nextMedia === "object") {
    mediaMapState = { ...nextMedia };
  }
  if (nextHidden && typeof nextHidden === "object") {
    const clean: HiddenDefaultSlotsMap = {};
    for (const [k, v] of Object.entries(nextHidden)) {
      if (v === true) clean[k] = true;
    }
    hiddenDefaultSlotsState = clean;
  }
  notifyListeners();
}

export function isAdminMediaUnlocked(): boolean {
  if (!adminBearerToken) return false;
  if (adminTokenExpiresAtMs > 0 && Date.now() >= adminTokenExpiresAtMs) {
    adminBearerToken = null;
    adminTokenExpiresAtMs = 0;
    notifyListeners();
    return false;
  }
  return true;
}

export function getAdminMediaToken(): string | null {
  return isAdminMediaUnlocked() ? adminBearerToken : null;
}

export function lockAdminMedia(): void {
  adminBearerToken = null;
  adminTokenExpiresAtMs = 0;
  notifyListeners();
}

export async function fetchCustomMediaMap(
  baseUrl = ""
): Promise<CustomMediaMap> {
  const prefix = baseUrl ? baseUrl.replace(/\/+$/, "") : "";
  const res = await fetch(`${prefix}/api/custom-media`, {
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} fetching custom media`);
  }
  const data = await res.json();
  const next =
    data?.customMediaMap && typeof data.customMediaMap === "object"
      ? (data.customMediaMap as CustomMediaMap)
      : {};
  const nextHidden =
    data?.hiddenDefaultSlots && typeof data.hiddenDefaultSlots === "object"
      ? (data.hiddenDefaultSlots as HiddenDefaultSlotsMap)
      : {};
  setCustomMediaStateSnapshot(next, nextHidden);
  return next;
}

export async function unlockAdminMedia(
  password: string,
  baseUrl = "",
  openedAtMs?: number
): Promise<{ ok: boolean; error?: string }> {
  const prefix = baseUrl ? baseUrl.replace(/\/+$/, "") : "";
  const res = await fetch(`${prefix}/api/admin/unlock`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      password,
      tzOffsetMinutes: new Date().getTimezoneOffset(),
      ...(typeof openedAtMs === "number" ? { openedAtMs } : {}),
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.token) {
    return {
      ok: false,
      error:
        data?.error ||
        "ತಪ್ಪಾದ ಪಾಸ್‌ವರ್ಡ್! ದಯವಿಟ್ಟು ಸರಿಯಾದ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ. / Invalid password.",
    };
  }
  adminBearerToken = String(data.token);
  adminTokenExpiresAtMs = data.expiresAt
    ? Date.parse(String(data.expiresAt)) || Date.now() + 4 * 60 * 60 * 1000
    : Date.now() + 4 * 60 * 60 * 1000;
  notifyListeners();
  return { ok: true };
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("Could not read file"));
      }
    };
    reader.onerror = () => reject(new Error("File read failed"));
    reader.readAsDataURL(file);
  });
}

function inferMediaMime(file: File): string {
  const raw = (file.type || "").toLowerCase();
  if (raw) return raw;
  const name = (file.name || "").toLowerCase();
  if (name.endsWith(".mp4")) return "video/mp4";
  if (name.endsWith(".webm")) return "video/webm";
  if (name.endsWith(".png")) return "image/png";
  if (name.endsWith(".jpg") || name.endsWith(".jpeg")) return "image/jpeg";
  if (name.endsWith(".webp")) return "image/webp";
  if (name.endsWith(".gif")) return "image/gif";
  return "";
}

function prepareMediaDataUrl(file: File): Promise<string> {
  const allowedImages = new Set([
    "image/png",
    "image/jpeg",
    "image/jpg",
    "image/webp",
    "image/gif",
  ]);
  const allowedVideos = new Set(["video/mp4", "video/webm"]);
  const mime = inferMediaMime(file);

  if (allowedVideos.has(mime)) {
    if (file.size > 30 * 1024 * 1024) {
      return Promise.reject(
        new Error(
          "ವಿಡಿಯೋ/ಅನಿಮೇಷನ್ ಫೈಲ್ 30 MB ಗಿಂತ ಚಿಕ್ಕದಾಗಿರಬೇಕು. / Video or animation must be under 30 MB."
        )
      );
    }
    return readFileAsDataUrl(file).then((rawDataUrl) => {
      // Ensure data URI header carries valid MIME even if OS omitted file.type
      if (rawDataUrl.startsWith("data:application/octet-stream")) {
        return rawDataUrl.replace(/^data:application\/octet-stream/, `data:${mime}`);
      }
      return rawDataUrl;
    });
  }

  if (!allowedImages.has(mime)) {
    return Promise.reject(
      new Error(
        "PNG, JPEG, WebP, GIF ಚಿತ್ರಗಳು ಅಥವಾ MP4/WebM ವಿಡಿಯೋ ಮಾತ್ರ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ. / Only PNG, JPEG, WebP, GIF images or MP4/WebM videos are supported."
      )
    );
  }

  return readFileAsDataUrl(file).then((rawDataUrl) => {
    // Keep animated GIFs or files under 7.5 MB untouched
    if (mime === "image/gif" || file.size <= 7.5 * 1024 * 1024) {
      return rawDataUrl;
    }

    // Smoothly downscale huge images (> 7.5 MB) to fit comfortably under server 12 MB cap
    return new Promise<string>((resolve) => {
      const img = new Image();
      img.onload = () => {
        try {
          const maxDim = 2400;
          const w = img.naturalWidth || img.width || 1600;
          const h = img.naturalHeight || img.height || 1200;
          const scale = Math.min(1, maxDim / Math.max(w, h));
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(w * scale));
          canvas.height = Math.max(1, Math.round(h * scale));
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            resolve(rawDataUrl);
            return;
          }
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = "high";
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const out = canvas.toDataURL("image/jpeg", 0.92);
          resolve(out);
        } catch {
          resolve(rawDataUrl);
        }
      };
      img.onerror = () => resolve(rawDataUrl);
      img.src = rawDataUrl;
    });
  });
}

export async function uploadCustomMediaImage(params: {
  slotKey: string;
  file: File;
  caption?: string;
  baseUrl?: string;
}): Promise<{ ok: boolean; error?: string; entry?: CustomMediaItem }> {
  const token = getAdminMediaToken();
  if (!token) {
    return {
      ok: false,
      error: "ದಯವಿಟ್ಟು ಮೊದಲು ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ ಅನ್‌ಲಾಕ್ ಮಾಡಿ. / Please unlock with admin password first.",
    };
  }

  let base64DataUrl: string;
  try {
    base64DataUrl = await prepareMediaDataUrl(params.file);
  } catch (err: any) {
    return { ok: false, error: err?.message || "Invalid media file" };
  }

  const prefix = params.baseUrl ? params.baseUrl.replace(/\/+$/, "") : "";
  const res = await fetch(`${prefix}/api/custom-media`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      slotKey: params.slotKey,
      base64DataUrl,
      caption: params.caption?.trim() || undefined,
    }),
  });

  if (res.status === 401) {
    lockAdminMedia();
    return {
      ok: false,
      error: "ಅಧಿವೇಶನ ಅವಧಿ ಮುಗಿದಿದೆ. ದಯವಿಟ್ಟು ಮರು-ಅನ್‌ಲಾಕ್ ಮಾಡಿ. / Session expired, please unlock again.",
    };
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.customMediaMap) {
    return {
      ok: false,
      error: data?.error || "ಚಿತ್ರ ಉಳಿಸಲು ವಿಫಲವಾಗಿದೆ / Failed to save image",
    };
  }

  setCustomMediaMapSnapshot(data.customMediaMap as CustomMediaMap);
  return { ok: true, entry: data.entry as CustomMediaItem };
}

export async function deleteCustomMediaImage(params: {
  slotKey: string;
  imageId: string;
  baseUrl?: string;
}): Promise<{ ok: boolean; error?: string }> {
  const token = getAdminMediaToken();
  if (!token) {
    return {
      ok: false,
      error: "ದಯವಿಟ್ಟು ಮೊದಲು ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ ಅನ್‌ಲಾಕ್ ಮಾಡಿ. / Please unlock with admin password first.",
    };
  }

  const prefix = params.baseUrl ? params.baseUrl.replace(/\/+$/, "") : "";
  const res = await fetch(`${prefix}/api/custom-media`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      slotKey: params.slotKey,
      imageId: params.imageId,
    }),
  });

  if (res.status === 401) {
    lockAdminMedia();
    return {
      ok: false,
      error: "ಅಧಿವೇಶನ ಅವಧಿ ಮುಗಿದಿದೆ. ದಯವಿಟ್ಟು ಮರು-ಅನ್‌ಲಾಕ್ ಮಾಡಿ. / Session expired, please unlock again.",
    };
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.customMediaMap) {
    return {
      ok: false,
      error: data?.error || "ಚಿತ್ರ ತೆಗೆಯಲು ವಿಫಲವಾಗಿದೆ / Failed to remove image",
    };
  }

  setCustomMediaMapSnapshot(data.customMediaMap as CustomMediaMap);
  return { ok: true };
}

export async function setDefaultSlotHidden(params: {
  slotKey: string;
  hidden: boolean;
  baseUrl?: string;
}): Promise<{ ok: boolean; error?: string }> {
  const token = getAdminMediaToken();
  if (!token) {
    return {
      ok: false,
      error:
        "ದಯವಿಟ್ಟು ಮೊದಲು ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ ಅನ್‌ಲಾಕ್ ಮಾಡಿ. / Please unlock with admin password first.",
    };
  }

  const prefix = params.baseUrl ? params.baseUrl.replace(/\/+$/, "") : "";
  const res = await fetch(`${prefix}/api/default-media-visibility`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      slotKey: params.slotKey,
      hidden: params.hidden,
    }),
  });

  if (res.status === 401) {
    lockAdminMedia();
    return {
      ok: false,
      error:
        "ಅಧಿವೇಶನ ಅವಧಿ ಮುಗಿದಿದೆ. ದಯವಿಟ್ಟು ಮರು-ಅನ್‌ಲಾಕ್ ಮಾಡಿ. / Session expired, please unlock again.",
    };
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.hiddenDefaultSlots) {
    return {
      ok: false,
      error:
        data?.error ||
        "ಮೂಲ ಚಿತ್ರದ ಸ್ಥಿತಿ ಬದಲಿಸಲು ವಿಫಲವಾಗಿದೆ / Failed to update default image visibility",
    };
  }

  setHiddenDefaultSlotsSnapshot(data.hiddenDefaultSlots as HiddenDefaultSlotsMap);
  return { ok: true };
}

export async function reorderCustomMediaImage(params: {
  slotKey: string;
  imageId: string;
  direction: "left" | "right";
  baseUrl?: string;
}): Promise<{ ok: boolean; error?: string }> {
  const token = getAdminMediaToken();
  if (!token) {
    return {
      ok: false,
      error: "Please unlock Admin Mode first.",
    };
  }
  const prefix = params.baseUrl ? params.baseUrl.replace(/\/+$/, "") : "";
  const res = await fetch(`${prefix}/api/custom-media/reorder`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      slotKey: params.slotKey,
      imageId: params.imageId,
      direction: params.direction,
    }),
  });
  if (res.status === 401) {
    lockAdminMedia();
    return { ok: false, error: "Session expired, please unlock again." };
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.customMediaMap) {
    return { ok: false, error: data?.error || "Failed to reorder image" };
  }
  setCustomMediaMapSnapshot(data.customMediaMap as CustomMediaMap);
  return { ok: true };
}

export async function updateCustomMediaCaption(params: {
  slotKey: string;
  imageId: string;
  caption: string;
  baseUrl?: string;
}): Promise<{ ok: boolean; error?: string }> {
  const token = getAdminMediaToken();
  if (!token) {
    return {
      ok: false,
      error: "Please unlock Admin Mode first.",
    };
  }
  const prefix = params.baseUrl ? params.baseUrl.replace(/\/+$/, "") : "";
  const res = await fetch(`${prefix}/api/custom-media/caption`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      slotKey: params.slotKey,
      imageId: params.imageId,
      caption: params.caption,
    }),
  });
  if (res.status === 401) {
    lockAdminMedia();
    return { ok: false, error: "Session expired, please unlock again." };
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.customMediaMap) {
    return { ok: false, error: data?.error || "Failed to update caption" };
  }
  setCustomMediaMapSnapshot(data.customMediaMap as CustomMediaMap);
  return { ok: true };
}

export async function saveMantraOverrideApi(params: {
  mantraId: string;
  override: Record<string, any> | null;
  baseUrl?: string;
}): Promise<{ ok: boolean; error?: string; mantraOverrides?: Record<string, any> }> {
  const token = getAdminMediaToken();
  if (!token) {
    return { ok: false, error: "Please unlock Admin Mode first." };
  }
  const prefix = params.baseUrl ? params.baseUrl.replace(/\/+$/, "") : "";
  const res = await fetch(`${prefix}/api/mantras-override`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      mantraId: params.mantraId,
      override: params.override,
    }),
  });
  if (res.status === 401) {
    lockAdminMedia();
    return { ok: false, error: "Session expired, please unlock again." };
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    return { ok: false, error: data?.error || "Failed to save mantra edits" };
  }
  return { ok: true, mantraOverrides: data?.mantraOverrides };
}

export async function saveTabAssignmentsApi(params: {
  tabAssignments: Record<string, string[]>;
  baseUrl?: string;
}): Promise<{ ok: boolean; error?: string; tabAssignments?: Record<string, string[]> }> {
  const token = getAdminMediaToken();
  if (!token) {
    return { ok: false, error: "Please unlock Admin Mode first." };
  }
  const prefix = params.baseUrl ? params.baseUrl.replace(/\/+$/, "") : "";
  const res = await fetch(`${prefix}/api/tab-assignments`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      tabAssignments: params.tabAssignments,
    }),
  });
  if (res.status === 401) {
    lockAdminMedia();
    return { ok: false, error: "Session expired, please unlock again." };
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    return { ok: false, error: data?.error || "Failed to save tab assignments" };
  }
  return { ok: true, tabAssignments: data?.tabAssignments };
}

export function useCustomMediaStore() {
  const [, setTick] = useState(0);

  useEffect(() => {
    const onChange = () => setTick((n) => n + 1);
    listeners.add(onChange);
    return () => {
      listeners.delete(onChange);
    };
  }, []);

  return {
    customMediaMap: mediaMapState,
    hiddenDefaultSlots: hiddenDefaultSlotsState,
    isUnlocked: isAdminMediaUnlocked(),
  };
}
