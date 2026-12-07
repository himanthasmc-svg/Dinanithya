import { useEffect, useState } from "react";

export function sanitizeDownloadFilename(name: string): string {
  const cleaned = (name || "sacred-deity-image")
    .toLowerCase()
    .replace(/[^a-z0-9\s-_]/gi, " ")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 72);
  return cleaned || "nitya-pathana-deity-hd";
}

export function isVideoMediaSrc(src?: string | null): boolean {
  const s = (src || "").trim();
  return Boolean(
    s && (/\.(?:mp4|webm)(?:[?#]|$)/i.test(s) || /^data:video\//i.test(s))
  );
}

export function getVideoPosterSrc(src: string): string {
  if (!src) return src;
  if (/SankalpaMain_image_place_6b7e77fc\.mp4/i.test(src)) {
    return "/deity-art/sankalpa_main_poster.jpg";
  }
  if (/Tab08_Annapoorneshwari_Stanza1_45661aeb\.mp4/i.test(src)) {
    return "/deity-art/tab08_annapoorna_stanza1_poster.jpg";
  }
  if (/TAB__06_Stanza_1(?:_clean|_ca94800b)?\.mp4/i.test(src)) {
    return "/deity-art/tab06_traiyambaka_stanza1_poster.jpg";
  }
  if (/^data:video\//i.test(src.trim())) {
    return "";
  }
  return src;
}

const crispZoomCache = new Map<string, string>();
const crispZoomInFlight = new Map<string, Promise<string>>();
const zoom4kCache = new Map<string, string>();
const zoom4kInFlight = new Map<string, Promise<string>>();

/**
 * Progressive multi-step 1.5x bicubic upscale + halo-clamped edge-preserving unsharp clarity filter.
 * Ensures smaller stanza portraits/thumbnails render studio-sharp like Sankalpa hero art
 * both inline, inside 16:9 widescreen zoom (4K UHD 3840px), and in 4K UHD downloads.
 */
function renderCrispUpscaledCanvas(
  img: HTMLImageElement,
  targetLongEdge = 1600,
  sharpenStrength = 0.34
): HTMLCanvasElement {
  const natW = img.naturalWidth || img.width || 1280;
  const natH = img.naturalHeight || img.height || 720;
  const longEdge = Math.max(natW, natH);

  // Never downscale native ultra-HD images; progressively upscale smaller portraits up to targetLongEdge
  const scale =
    longEdge < targetLongEdge ? Math.min(4.5, targetLongEdge / longEdge) : 1;
  const outW = Math.max(1, Math.round(natW * scale));
  const outH = Math.max(1, Math.round(natH * scale));

  // Multi-step progressive 1.5x scaling avoids stair-step edges & soft mush
  let sourceNode: HTMLCanvasElement | HTMLImageElement = img;
  let curW = natW;
  let curH = natH;
  let stepGuard = 0;
  while (curW * 1.5 < outW && curH * 1.5 < outH && stepGuard < 5) {
    stepGuard++;
    const nextW = Math.min(outW, Math.round(curW * 1.5));
    const nextH = Math.min(outH, Math.round(curH * 1.5));
    const mid = document.createElement("canvas");
    mid.width = nextW;
    mid.height = nextH;
    const mctx = mid.getContext("2d");
    if (!mctx) break;
    mctx.imageSmoothingEnabled = true;
    mctx.imageSmoothingQuality = "high";
    mctx.drawImage(sourceNode, 0, 0, nextW, nextH);
    sourceNode = mid;
    curW = nextW;
    curH = nextH;
  }

  const canvas = document.createElement("canvas");
  canvas.width = outW;
  canvas.height = outH;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return canvas;

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(sourceNode, 0, 0, outW, outH);

  // Apply halo-clamped 3x3 edge-preserving clarity convolution across all 4K aspect ratios (up to 16.8 MP)
  if ((scale > 1.03 || sharpenStrength >= 0.3) && sharpenStrength > 0 && outW * outH <= 16800000) {
    try {
      const imgData = ctx.getImageData(0, 0, outW, outH);
      const src = imgData.data;
      const out = new Uint8ClampedArray(src);
      const k = Math.max(sharpenStrength, 0.34);
      const rowStride = outW * 4;
      const clampDelta = 28;

      for (let y = 1; y < outH - 1; y++) {
        const rowOff = y * rowStride;
        for (let x = 1; x < outW - 1; x++) {
          const i = rowOff + x * 4;
          const up = i - rowStride;
          const dn = i + rowStride;
          const lf = i - 4;
          const rt = i + 4;

          for (let c = 0; c < 3; c++) {
            const val = src[i + c];
            const blur4 =
              src[up + c] + src[dn + c] + src[lf + c] + src[rt + c];
            let delta = k * (4 * val - blur4);
            if (delta > clampDelta) delta = clampDelta;
            else if (delta < -clampDelta) delta = -clampDelta;
            out[i + c] = val + delta;
          }
        }
      }
      ctx.putImageData(new ImageData(out, outW, outH), 0, 0);
    } catch {
      // Ignore security/tainted canvas errors gracefully
    }
  }

  return canvas;
}

function loadCorsImage(src: string): Promise<HTMLImageElement> {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    if (!src.startsWith("data:") && !src.startsWith("/")) {
      el.crossOrigin = "anonymous";
    }
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error("Image load failed"));
    el.src = src;
  });
}

export async function getCrispZoomImageUrl(src: string): Promise<string> {
  if (!src || typeof document === "undefined" || isVideoMediaSrc(src)) return src;
  const cached = crispZoomCache.get(src);
  if (cached) return cached;

  const existing = crispZoomInFlight.get(src);
  if (existing) return existing;

  const task = (async () => {
    try {
      const img = await loadCorsImage(src);
      const natW = img.naturalWidth || img.width || 0;
      const natH = img.naturalHeight || img.height || 0;
      const maxDim = Math.max(natW, natH);

      // Native HD inline thumbnails (>= 1920px) stay lightweight while scrolling cards
      if (maxDim >= 1920) {
        crispZoomCache.set(src, src);
        return src;
      }

      const canvas = renderCrispUpscaledCanvas(img, Math.max(1800, maxDim), 0.36);
      const enhancedUrl = canvas.toDataURL("image/webp", 0.94);
      crispZoomCache.set(src, enhancedUrl);
      return enhancedUrl;
    } catch {
      return src;
    } finally {
      crispZoomInFlight.delete(src);
    }
  })();

  crispZoomInFlight.set(src, task);
  return task;
}

/**
 * Generates a true 4K UHD (up to 3840px) sharpened source specifically for 16:9 zoomed viewing
 * so even 1376x768 or cropped stanza portraits never appear blurry when enlarged.
 */
export async function getCrisp4kZoomImageUrl(src: string): Promise<string> {
  if (!src || typeof document === "undefined" || isVideoMediaSrc(src)) return src;
  const cached = zoom4kCache.get(src);
  if (cached) return cached;

  const existing = zoom4kInFlight.get(src);
  if (existing) return existing;

  const task = (async () => {
    try {
      const img = await loadCorsImage(src);
      const natW = img.naturalWidth || img.width || 0;
      const natH = img.naturalHeight || img.height || 0;
      const maxDim = Math.max(natW, natH);

      if (maxDim >= 3600) {
        zoom4kCache.set(src, src);
        return src;
      }

      const canvas = renderCrispUpscaledCanvas(img, 3840, 0.38);
      const enhancedUrl =
        canvas.toDataURL("image/webp", 0.96) || canvas.toDataURL("image/png", 0.96);
      zoom4kCache.set(src, enhancedUrl);
      return enhancedUrl;
    } catch {
      return src;
    } finally {
      zoom4kInFlight.delete(src);
    }
  })();

  zoom4kInFlight.set(src, task);
  return task;
}

/**
 * React hook returning cached crisp HD version of any sacred deity/stanza image inline.
 */
export function useCrispSacredImage(src: string): string {
  const [resolvedSrc, setResolvedSrc] = useState<string>(() => {
    if (!src || isVideoMediaSrc(src)) return src;
    return crispZoomCache.get(src) || src;
  });

  useEffect(() => {
    if (!src || isVideoMediaSrc(src)) {
      setResolvedSrc(src);
      return;
    }
    const cached = crispZoomCache.get(src);
    if (cached) {
      setResolvedSrc(cached);
      return;
    }
    setResolvedSrc(src);
    let cancelled = false;
    void getCrispZoomImageUrl(src).then((crisp) => {
      if (!cancelled && crisp && crisp !== src) {
        setResolvedSrc(crisp);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [src]);

  return resolvedSrc || src;
}

export async function downloadHighResStanzaImage(
  src: string,
  titleLabel?: string
): Promise<void> {
  if (!src || typeof document === "undefined") return;

  const baseName = sanitizeDownloadFilename(titleLabel || "deity-darshan-4k");
  if (isVideoMediaSrc(src)) {
    const a = document.createElement("a");
    a.href = src;
    a.download = `${baseName}.mp4`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    return;
  }
  const fileName = `${baseName}-4K-16x9.png`;

  try {
    const img = await loadCorsImage(src);
    const sharpSource = renderCrispUpscaledCanvas(img, 3840, 0.36);
    const srcW = sharpSource.width || img.naturalWidth || 1920;
    const srcH = sharpSource.height || img.naturalHeight || 1080;

    // Output true 4K UHD 16:9 landscape (3840 x 2160) with clean sanctuary framing
    const outW = 3840;
    const outH = 2160;

    const canvas = document.createElement("canvas");
    canvas.width = outW;
    canvas.height = outH;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas context unavailable");

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    const grad = ctx.createRadialGradient(
      outW / 2,
      outH / 2,
      outH * 0.08,
      outW / 2,
      outH / 2,
      outW * 0.65
    );
    grad.addColorStop(0, "#241710");
    grad.addColorStop(0.55, "#140E0B");
    grad.addColorStop(1, "#090605");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, outW, outH);

    // Draw crisp uncropped full sacred image maximized inside 3840x2160 (16:9)
    const fitScale = Math.min(outW / srcW, outH / srcH);
    const drawW = Math.round(srcW * fitScale);
    const drawH = Math.round(srcH * fitScale);
    const drawX = Math.round((outW - drawW) / 2);
    const drawY = Math.round((outH - drawH) / 2);
    ctx.drawImage(sharpSource, drawX, drawY, drawW, drawH);

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob((b) => resolve(b), "image/png", 1.0)
    );

    if (blob) {
      const objUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = objUrl;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(() => URL.revokeObjectURL(objUrl), 2500);
      return;
    }

    const dataUrl = canvas.toDataURL("image/png", 1.0);
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  } catch {
    const a = document.createElement("a");
    a.href = src;
    a.download = `${baseName}.jpg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }
}

export interface ProtectedDownloadRequest {
  src: string;
  titleLabel?: string;
}

type DownloadRequestListener = (req: ProtectedDownloadRequest | null) => void;
const downloadRequestListeners = new Set<DownloadRequestListener>();

export function requestProtectedImageDownload(
  src: string,
  titleLabel?: string
): void {
  if (!src) return;
  downloadRequestListeners.forEach((fn) => fn({ src, titleLabel }));
}

export function closeProtectedImageDownload(): void {
  downloadRequestListeners.forEach((fn) => fn(null));
}

export function subscribeImageDownloadRequests(
  listener: DownloadRequestListener
): () => void {
  downloadRequestListeners.add(listener);
  return () => {
    downloadRequestListeners.delete(listener);
  };
}

