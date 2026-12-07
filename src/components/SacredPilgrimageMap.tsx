/// <reference types="google.maps" />
import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  InfoWindow,
  useMap,
  useMapsLibrary,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  APILoadingStatus,
} from "@vis.gl/react-google-maps";
import {
  MapPin,
  Compass,
  ExternalLink,
  RotateCcw,
  Loader2,
  Sparkles,
  BookOpen,
  Layers,
  AlertTriangle,
  LocateFixed,
  X,
} from "lucide-react";
import {
  PilgrimageMapType,
  SacredPilgrimageSite,
  SHAKTI_PEETHA_SITES,
  JYOTIRLINGA_SITES,
  SHAKTI_PEETHA_52_SITES,
  YOGINI_64_TEMPLE_SITES,
} from "../data/sacredPilgrimageSites";

interface SacredPilgrimageMapProps {
  type: PilgrimageMapType;
  darkMode?: boolean;
}

interface CachedPlaceCoords {
  placeId: string;
  lat: number;
  lng: number;
  cachedAt: number;
}

interface ResolvedPlaceInfo {
  placeId: string;
  lat: number;
  lng: number;
  displayName?: string;
  formattedAddress?: string;
  googleMapsURI?: string;
}

type RegionFilterKey = "all" | "north" | "east" | "west" | "south" | "subcontinent";

// Per Google Maps Platform Service Specific Terms, lat/lng may be cached up to 30 consecutive days
// and place_id may be stored indefinitely. Non-geospatial fields are kept only in memory for this session.
const GEO_CACHE_KEY_PREFIX = "nitya_pathana_gmp_geo_v3_";
const GEO_CACHE_LEGACY_PREFIX = "nitya_pathana_gmp_geo_v2_";
const GEO_CACHE_TTL_MS = 14 * 24 * 60 * 60 * 1000; // 14 days (< 30-day ToS limit)
const INDIA_DEFAULT_CENTER = { lat: 22.5, lng: 80.5 };
const INDIA_DEFAULT_ZOOM = 4.5;

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "").trim();

// Session-scoped in-memory cache (avoids redundant lookups when switching between Tabs #14, #30, #55, #56)
const MEMORY_RESOLVED_CACHE: Record<string, ResolvedPlaceInfo> = {};

export const PilgrimageMapsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  if (!MAPS_API_KEY) return <>{children}</>;
  return (
    <APIProvider apiKey={MAPS_API_KEY} language="en" region="IN">
      {children}
    </APIProvider>
  );
};

function normalizeCacheToken(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

function getSiteCacheKey(site: SacredPilgrimageSite): string {
  const base = normalizeCacheToken(site.canonicalKey || site.placeQuery);
  return GEO_CACHE_KEY_PREFIX + base;
}

function getLegacySiteCacheKeys(site: SacredPilgrimageSite): string[] {
  const keys: string[] = [];
  if (site.canonicalKey) {
    keys.push(GEO_CACHE_KEY_PREFIX + "canon_" + normalizeCacheToken(site.canonicalKey));
  }
  keys.push(GEO_CACHE_LEGACY_PREFIX + normalizeCacheToken(site.placeQuery));
  return keys;
}

function readCachedGeo(site: SacredPilgrimageSite): ResolvedPlaceInfo | null {
  const primaryKey = getSiteCacheKey(site);
  if (MEMORY_RESOLVED_CACHE[primaryKey]) {
    return MEMORY_RESOLVED_CACHE[primaryKey];
  }
  try {
    const candidateKeys = [primaryKey, ...getLegacySiteCacheKeys(site)];
    for (let i = 0; i < candidateKeys.length; i++) {
      const raw = localStorage.getItem(candidateKeys[i]);
      if (!raw) continue;
      const parsed = JSON.parse(raw) as CachedPlaceCoords;
      if (
        typeof parsed?.lat === "number" &&
        typeof parsed?.lng === "number" &&
        !Number.isNaN(parsed.lat) &&
        !Number.isNaN(parsed.lng) &&
        typeof parsed?.cachedAt === "number" &&
        Date.now() - parsed.cachedAt < GEO_CACHE_TTL_MS
      ) {
        const info: ResolvedPlaceInfo = {
          placeId: typeof parsed.placeId === "string" ? parsed.placeId : "",
          lat: parsed.lat,
          lng: parsed.lng,
        };
        MEMORY_RESOLVED_CACHE[primaryKey] = info;
        if (i > 0) {
          try {
            localStorage.setItem(primaryKey, JSON.stringify(parsed));
          } catch {
            // ignore storage migration errors
          }
        }
        return info;
      }
    }
  } catch {
    // Ignore storage read issues
  }
  return null;
}

function writeCachedGeo(site: SacredPilgrimageSite, data: CachedPlaceCoords): void {
  const primaryKey = getSiteCacheKey(site);
  MEMORY_RESOLVED_CACHE[primaryKey] = {
    placeId: data.placeId,
    lat: data.lat,
    lng: data.lng,
  };
  try {
    localStorage.setItem(primaryKey, JSON.stringify(data));
  } catch {
    // Ignore storage quota issues
  }
}

function getRegionCodeForSite(site: SacredPilgrimageSite): string | undefined {
  const loc = `${site.stateOrCountryEn} ${site.kshetraEn} ${site.placeQuery}`.toLowerCase();
  if (loc.includes("sri lanka") || loc.includes("trincomalee")) return "lk";
  if (loc.includes("nepal") || loc.includes("kathmandu") || loc.includes("muktinath")) return "np";
  if (loc.includes("bangladesh") || loc.includes("dhaka") || loc.includes("sylhet") || loc.includes("chittagong")) return "bd";
  if (loc.includes("pakistan") || loc.includes("balochistan") || loc.includes("neelum")) return "pk";
  if (loc.includes("tibet") || loc.includes("manasarovar") || loc.includes("kashmir")) return undefined;
  if (loc.includes("india")) return "in";
  return undefined;
}

function buildSearchQueriesForSite(site: SacredPilgrimageSite): string[] {
  const kshetraMain = site.kshetraEn.replace(/\([^)]*\)/g, " ").replace(/\s+/g, " ").trim();
  const kshetraExpanded = site.kshetraEn.replace(/[()]/g, " ").replace(/\s+/g, " ").trim();
  const stateClean = site.stateOrCountryEn.replace(/\([^)]*\)/g, " ").replace(/\s+/g, " ").trim();
  const shortFallback = kshetraMain && stateClean ? `${kshetraMain}, ${stateClean}` : "";
  const fullFallback = kshetraExpanded && stateClean ? `${kshetraExpanded}, ${stateClean}` : "";
  const raw = [site.placeQuery, site.fallbackPlaceQuery, shortFallback, fullFallback].filter(
    (q): q is string => Boolean(q && q.trim())
  );
  const seen = new Set<string>();
  return raw.filter((q) => {
    const key = q.toLowerCase().trim();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function isQuotaError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err ?? "");
  return /429|RESOURCE_EXHAUSTED|OVER_QUERY_LIMIT|OverQuotaMapError|QuotaExceededError/i.test(msg);
}

function sleepMs(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function computeDistanceKm(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number }
): number {
  const R = 6371;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const sinLat = Math.sin(dLat / 2);
  const sinLng = Math.sin(dLng / 2);
  const h =
    sinLat * sinLat +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * sinLng * sinLng;
  return Math.round(2 * R * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h)));
}

function getMarkerThemeColor(type: PilgrimageMapType, isSelected: boolean): string {
  if (isSelected) return "#F59E0B";
  switch (type) {
    case "shaktipeetha":
      return "#9A3412";
    case "shaktipeetha52":
      return "#B91C1C";
    case "yogini64":
      return "#6D28D9";
    case "jyotirlinga":
    default:
      return "#7C2D12";
  }
}

interface NumberedSiteMarkerProps {
  site: SacredPilgrimageSite;
  resolved: ResolvedPlaceInfo;
  isSelected: boolean;
  mapType: PilgrimageMapType;
  onSelect: (site: SacredPilgrimageSite, marker: google.maps.marker.AdvancedMarkerElement | null) => void;
}

const NumberedSiteMarker: React.FC<NumberedSiteMarkerProps> = ({
  site,
  resolved,
  isSelected,
  mapType,
  onSelect,
}) => {
  const [markerRef, marker] = useAdvancedMarkerRef();

  const handleClick = useCallback(() => {
    onSelect(site, marker);
  }, [onSelect, site, marker]);

  const bgColor = getMarkerThemeColor(mapType, isSelected);
  const ringColor = isSelected ? "#FEF3C7" : "#FFFFFF";
  const isCompact = mapType === "shaktipeetha52";

  return (
    <AdvancedMarker
      ref={markerRef}
      position={{ lat: resolved.lat, lng: resolved.lng }}
      title={`${site.number}. ${site.deityEn} — ${site.kshetraEn}`}
      zIndex={isSelected ? 1000 : site.number}
      onClick={handleClick}
    >
      <div
        className={`group flex flex-col items-center cursor-pointer transition-transform duration-200 ${
          isSelected ? "scale-125" : "hover:scale-115"
        }`}
      >
        <div
          style={{
            backgroundColor: bgColor,
            borderColor: ringColor,
          }}
          className={`${
            isCompact ? "w-7 h-7 text-[11px]" : "w-8 h-8 text-xs"
          } rounded-full border-2 shadow-lg flex items-center justify-center text-white font-mono font-extrabold select-none`}
        >
          {site.number}
        </div>
        <div
          style={{
            borderTopColor: bgColor,
          }}
          className="w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[6px] -mt-[1px]"
        />
      </div>
    </AdvancedMarker>
  );
};

interface PilgrimageMapInnerProps {
  type: PilgrimageMapType;
  allSites: SacredPilgrimageSite[];
  visibleSites: SacredPilgrimageSite[];
  resolvedMap: Record<string, ResolvedPlaceInfo>;
  setResolvedMap: React.Dispatch<React.SetStateAction<Record<string, ResolvedPlaceInfo>>>;
  selectedSiteId: string | null;
  onSelectSite: (site: SacredPilgrimageSite, marker?: google.maps.marker.AdvancedMarkerElement | null) => void;
  selectedMarker: google.maps.marker.AdvancedMarkerElement | null;
  onCloseInfoWindow: () => void;
  mapTypeId: "terrain" | "hybrid" | "roadmap";
  fitBoundsTrigger: number;
  retryTrigger: number;
  setLoadingCount: React.Dispatch<React.SetStateAction<number>>;
  setMapError: React.Dispatch<React.SetStateAction<string | null>>;
  userLocation: { lat: number; lng: number } | null;
  focusUserTrigger: number;
}

const PilgrimageMapInner: React.FC<PilgrimageMapInnerProps> = ({
  type,
  allSites,
  visibleSites,
  resolvedMap,
  setResolvedMap,
  selectedSiteId,
  onSelectSite,
  selectedMarker,
  onCloseInfoWindow,
  mapTypeId,
  fitBoundsTrigger,
  retryTrigger,
  setLoadingCount,
  setMapError,
  userLocation,
  focusUserTrigger,
}) => {
  const map = useMap();
  const placesLib = useMapsLibrary("places");
  const coreLib = useMapsLibrary("core");
  const apiStatus = useApiLoadingStatus();

  const fetchedDetailIdsRef = useRef<Set<string>>(new Set());
  const singleResolveAttemptedRef = useRef<Set<string>>(new Set());
  const hasFittedInitialRef = useRef<boolean>(false);
  const hasFittedCompleteRef = useRef<boolean>(false);

  useEffect(() => {
    hasFittedInitialRef.current = false;
    hasFittedCompleteRef.current = false;
    singleResolveAttemptedRef.current.clear();
  }, [type, retryTrigger]);

  // Notify global quota handler if API loading fails
  useEffect(() => {
    if (apiStatus === APILoadingStatus.AUTH_FAILURE) {
      window.dispatchEvent(new CustomEvent("gmp-quota-exceeded"));
      setMapError("Google Maps authentication or daily quota limit reached.");
    } else if (apiStatus === APILoadingStatus.FAILED) {
      setMapError("Unable to load Google Maps JavaScript API.");
    }
  }, [apiStatus, setMapError]);

  const resolveSinglePlace = useCallback(
    async (
      site: SacredPilgrimageSite
    ): Promise<{ info: ResolvedPlaceInfo | null; lastError?: string }> => {
      if (!placesLib) return { info: null };
      const queries = buildSearchQueriesForSite(site);
      const regionCode = getRegionCodeForSite(site);
      let lastError: string | undefined;

      for (let i = 0; i < queries.length; i++) {
        const query = queries[i];
        try {
          const request: google.maps.places.SearchByTextRequest = {
            textQuery: query,
            fields: ["id", "location"],
            maxResultCount: 1,
          };
          if (regionCode && i === 0) {
            request.region = regionCode;
          }
          const response = await placesLib.Place.searchByText(request);
          const place = response?.places?.[0];
          if (place?.location) {
            const lat =
              typeof place.location.lat === "function"
                ? place.location.lat()
                : (place.location.lat as unknown as number);
            const lng =
              typeof place.location.lng === "function"
                ? place.location.lng()
                : (place.location.lng as unknown as number);
            if (typeof lat === "number" && typeof lng === "number" && !Number.isNaN(lat) && !Number.isNaN(lng)) {
              const resolvedId = typeof place.id === "string" ? place.id : "";
              writeCachedGeo(site, {
                placeId: resolvedId,
                lat,
                lng,
                cachedAt: Date.now(),
              });
              return {
                info: {
                  placeId: resolvedId,
                  lat,
                  lng,
                },
              };
            }
          }
        } catch (err) {
          if (isQuotaError(err)) {
            window.dispatchEvent(new CustomEvent("gmp-quota-exceeded"));
            throw err;
          }
          lastError = err instanceof Error ? err.message : String(err ?? "Lookup failed");
          console.warn(`[SacredPilgrimageMap] Place lookup retry (${site.id} · attempt ${i + 1}):`, lastError);
        }
      }
      return { info: null, lastError };
    },
    [placesLib]
  );

  // Resolve site coordinates via Places API (New) with 14-day canonicalKey cache, gentle pacing, and resilient per-site fallbacks
  useEffect(() => {
    if (!placesLib) return;

    let cancelled = false;
    const initialFromCache: Record<string, ResolvedPlaceInfo> = {};
    const sitesToFetch: SacredPilgrimageSite[] = [];

    for (const site of allSites) {
      const cached = readCachedGeo(site);
      if (cached) {
        initialFromCache[site.id] = cached;
      } else {
        sitesToFetch.push(site);
      }
    }

    if (Object.keys(initialFromCache).length > 0) {
      setResolvedMap((prev) => ({ ...prev, ...initialFromCache }));
    }

    if (sitesToFetch.length === 0) {
      setLoadingCount(0);
      setMapError(null);
      return;
    }

    setLoadingCount(sitesToFetch.length);
    setMapError(null);

    (async () => {
      let remaining = sitesToFetch.length;
      let hitQuota = false;
      let resolvedInRun = Object.keys(initialFromCache).length;
      let firstNonQuotaError: string | undefined;
      const BATCH_SIZE = 2;

      for (let i = 0; i < sitesToFetch.length; i += BATCH_SIZE) {
        if (cancelled) return;
        const batch = sitesToFetch.slice(i, i + BATCH_SIZE);

        const settled = await Promise.allSettled(
          batch.map(async (site) => {
            const result = await resolveSinglePlace(site);
            return { site, ...result };
          })
        );

        if (cancelled) return;

        const updates: Record<string, ResolvedPlaceInfo> = {};
        for (const res of settled) {
          if (res.status === "fulfilled") {
            if (res.value.info) {
              updates[res.value.site.id] = res.value.info;
              resolvedInRun += 1;
            } else if (res.value.lastError && !firstNonQuotaError) {
              firstNonQuotaError = res.value.lastError;
            }
          } else if (isQuotaError(res.reason)) {
            hitQuota = true;
          } else if (!firstNonQuotaError) {
            firstNonQuotaError =
              res.reason instanceof Error ? res.reason.message : String(res.reason ?? "");
          }
        }

        if (Object.keys(updates).length > 0) {
          setResolvedMap((prev) => ({ ...prev, ...updates }));
        }

        remaining = Math.max(0, remaining - batch.length);

        if (hitQuota) {
          setLoadingCount(0);
          setMapError("Google Maps daily demo quota reached while locating temples. Click Retry later or configure your own Maps API key.");
          return;
        }

        setLoadingCount(remaining);

        if (i + BATCH_SIZE < sitesToFetch.length) {
          await sleepMs(220);
        }
      }

      if (!cancelled && resolvedInRun === 0 && firstNonQuotaError) {
        setMapError(`Unable to locate shrines via Google Maps Places API: ${firstNonQuotaError}`);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [placesLib, type, allSites, retryTrigger, resolveSinglePlace, setResolvedMap, setLoadingCount, setMapError]);

  // If user clicks a site not yet resolved, prioritize resolving it immediately; otherwise lazily fetch fresh live Place details
  useEffect(() => {
    if (!placesLib || !selectedSiteId) return;
    const current = resolvedMap[selectedSiteId];

    if (!current) {
      if (singleResolveAttemptedRef.current.has(selectedSiteId)) return;
      const siteObj = allSites.find((s) => s.id === selectedSiteId);
      if (!siteObj) return;
      singleResolveAttemptedRef.current.add(selectedSiteId);
      let cancelled = false;
      resolveSinglePlace(siteObj)
        .then((res) => {
          if (!cancelled && res.info) {
            setResolvedMap((prev) => ({ ...prev, [selectedSiteId]: res.info! }));
          }
        })
        .catch(() => {});
      return () => {
        cancelled = true;
      };
    }

    if (!current.placeId) return;
    if (current.formattedAddress && current.googleMapsURI) return;
    if (fetchedDetailIdsRef.current.has(selectedSiteId)) return;

    fetchedDetailIdsRef.current.add(selectedSiteId);

    let cancelled = false;
    (async () => {
      try {
        const place = new placesLib.Place({ id: current.placeId });
        await place.fetchFields({
          fields: ["displayName", "formattedAddress", "googleMapsURI"],
        });
        if (cancelled) return;
        setResolvedMap((prev) => {
          const existing = prev[selectedSiteId];
          if (!existing) return prev;
          return {
            ...prev,
            [selectedSiteId]: {
              ...existing,
              displayName: place.displayName || existing.displayName,
              formattedAddress: place.formattedAddress || existing.formattedAddress,
              googleMapsURI: place.googleMapsURI || existing.googleMapsURI,
            },
          };
        });
      } catch (err) {
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent("gmp-quota-exceeded"));
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [placesLib, selectedSiteId, resolvedMap, allSites, resolveSinglePlace, setResolvedMap]);

  // Fit bounds smoothly to show visible resolved shrines
  const fitVisibleBounds = useCallback(() => {
    if (!map || !coreLib) return;
    const points = visibleSites
      .map((s) => resolvedMap[s.id])
      .filter((r): r is ResolvedPlaceInfo => Boolean(r));
    if (points.length === 0) return;

    const bounds = new coreLib.LatLngBounds();
    for (const pt of points) {
      bounds.extend({ lat: pt.lat, lng: pt.lng });
    }
    map.fitBounds(bounds, { top: 44, right: 36, bottom: 44, left: 36 });
  }, [map, coreLib, visibleSites, resolvedMap]);

  useEffect(() => {
    const resolvedCount = visibleSites.filter((s) => Boolean(resolvedMap[s.id])).length;
    if (!hasFittedInitialRef.current && map && coreLib && resolvedCount >= 1) {
      hasFittedInitialRef.current = true;
      fitVisibleBounds();
    }
    if (!hasFittedCompleteRef.current && !selectedSiteId && map && coreLib && resolvedCount === visibleSites.length && resolvedCount > 0) {
      hasFittedCompleteRef.current = true;
      fitVisibleBounds();
    }
  }, [map, coreLib, visibleSites, resolvedMap, selectedSiteId, fitVisibleBounds]);

  useEffect(() => {
    if (fitBoundsTrigger > 0) {
      fitVisibleBounds();
    }
  }, [fitBoundsTrigger, fitVisibleBounds]);

  // Pan smoothly to user's location when they click "My Location"
  useEffect(() => {
    if (!map || !userLocation || focusUserTrigger === 0) return;
    map.panTo(userLocation);
    const currentZoom = map.getZoom() ?? 5;
    if (currentZoom < 9) {
      map.setZoom(10);
    }
  }, [map, userLocation, focusUserTrigger]);

  // Pan and zoom smoothly when a site is selected
  useEffect(() => {
    if (!map || !selectedSiteId) return;
    const target = resolvedMap[selectedSiteId];
    if (!target) return;
    map.panTo({ lat: target.lat, lng: target.lng });
    const currentZoom = map.getZoom() ?? 5;
    if (currentZoom < 9) {
      map.setZoom(10);
    }
  }, [map, selectedSiteId, resolvedMap]);

  const selectedSite = useMemo(
    () => (selectedSiteId ? allSites.find((s) => s.id === selectedSiteId) || null : null),
    [selectedSiteId, allSites]
  );
  const selectedResolved = selectedSiteId ? resolvedMap[selectedSiteId] || null : null;
  const distanceFromUserKm =
    userLocation && selectedResolved
      ? computeDistanceKm(userLocation, { lat: selectedResolved.lat, lng: selectedResolved.lng })
      : null;

  const googleMapsLink =
    selectedSite && selectedResolved
      ? userLocation
        ? `https://www.google.com/maps/dir/?api=1&origin=${userLocation.lat},${userLocation.lng}&destination=${encodeURIComponent(
            selectedSite.placeQuery
          )}${selectedResolved.placeId ? `&destination_place_id=${encodeURIComponent(selectedResolved.placeId)}` : ""}`
        : selectedResolved.googleMapsURI ||
          (selectedResolved.placeId
            ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                selectedSite.placeQuery
              )}&query_place_id=${encodeURIComponent(selectedResolved.placeId)}`
            : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                selectedSite.placeQuery
              )}`)
      : null;

  return (
    <GoogleMap
      key={type}
      defaultCenter={INDIA_DEFAULT_CENTER}
      defaultZoom={INDIA_DEFAULT_ZOOM}
      mapId="DEMO_MAP_ID"
      mapTypeId={mapTypeId}
      gestureHandling="cooperative"
      streetViewControl={false}
      fullscreenControl={true}
      zoomControl={true}
      mapTypeControl={false}
      internalUsageAttributionIds={["gmp_mcp_codeassist_v1_aistudio"]}
      className="w-full h-full"
    >
      {userLocation && (
        <AdvancedMarker
          position={userLocation}
          title="ನಿಮ್ಮ ಪ್ರಸ್ತುತ ಸ್ಥಳ (Your Current Location)"
          zIndex={2000}
        >
          <div className="relative flex items-center justify-center">
            <span className="absolute w-7 h-7 rounded-full bg-blue-500/35 animate-ping" />
            <span className="relative w-4 h-4 rounded-full bg-blue-600 border-2 border-white shadow-md" />
          </div>
        </AdvancedMarker>
      )}

      {visibleSites.map((site) => {
        const resolved = resolvedMap[site.id];
        if (!resolved) return null;
        return (
          <NumberedSiteMarker
            key={site.id}
            site={site}
            resolved={resolved}
            isSelected={selectedSiteId === site.id}
            mapType={type}
            onSelect={(clickedSite, markerInstance) => onSelectSite(clickedSite, markerInstance)}
          />
        );
      })}

      {selectedSite && selectedResolved && (
        <InfoWindow
          anchor={selectedMarker || undefined}
          position={selectedMarker ? undefined : { lat: selectedResolved.lat, lng: selectedResolved.lng }}
          maxWidth={330}
          onCloseClick={onCloseInfoWindow}
        >
          <div className="p-1 text-stone-900 space-y-1.5 max-w-[305px]">
            <div className="flex items-center gap-2">
              <span
                style={{ backgroundColor: getMarkerThemeColor(type, false) }}
                className="inline-flex items-center justify-center w-6 h-6 rounded-full text-white font-mono text-xs font-bold shrink-0"
              >
                {selectedSite.number}
              </span>
              <div className="min-w-0">
                <div className="font-bold text-sm leading-tight text-[#9A3412]">
                  {selectedSite.deityKn}
                </div>
                <div className="text-[11px] font-semibold text-stone-600 leading-tight">
                  {selectedSite.deityEn}
                </div>
              </div>
            </div>

            {selectedSite.extraBadgeKn && (
              <div className="text-[11px] font-semibold text-purple-900 bg-purple-50 border border-purple-200 rounded-md px-2 py-1">
                {selectedSite.extraBadgeKn}
              </div>
            )}

            <div className="text-[11px] font-medium text-amber-900 bg-amber-50 border border-amber-200 rounded-md px-2 py-1">
              “{selectedSite.verseExcerptKn}” · ಶ್ಲೋಕ #{selectedSite.stanzaNumber}
            </div>

            <div className="text-xs text-stone-700 leading-snug">
              <strong>ಕ್ಷೇತ್ರ:</strong> {selectedSite.kshetraKn}, {selectedSite.stateOrCountryKn}
            </div>

            <p className="text-xs text-stone-800 leading-relaxed">
              {selectedSite.sacredDetailKn}
            </p>

            {selectedResolved.formattedAddress && (
              <div className="text-[11px] text-stone-500 pt-1 border-t border-stone-200">
                📍 {selectedResolved.formattedAddress}
              </div>
            )}

            {distanceFromUserKm !== null && (
              <div className="text-[11px] font-semibold text-blue-800 bg-blue-50 border border-blue-200 rounded-md px-2 py-1">
                🧭 ನಿಮ್ಮ ಸ್ಥಳದಿಂದ ಅಂದಾಜು ದೂರ: ~{distanceFromUserKm.toLocaleString()} km
              </div>
            )}

            {googleMapsLink && (
              <div className="pt-1">
                <a
                  href={googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#9A3412] hover:underline"
                >
                  <span>
                    {userLocation
                      ? "ನಿಮ್ಮ ಸ್ಥಳದಿಂದ ದಾರಿ ನೋಡಿ (Directions)"
                      : "Google Maps ನಲ್ಲಿ ತೆರೆಯಿರಿ (Open in Maps)"}
                  </span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            )}
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
};

export const SacredPilgrimageMap: React.FC<SacredPilgrimageMapProps> = ({ type }) => {
  const allSites = useMemo(() => {
    switch (type) {
      case "shaktipeetha":
        return SHAKTI_PEETHA_SITES;
      case "shaktipeetha52":
        return SHAKTI_PEETHA_52_SITES;
      case "yogini64":
        return YOGINI_64_TEMPLE_SITES;
      case "jyotirlinga":
      default:
        return JYOTIRLINGA_SITES;
    }
  }, [type]);

  const [regionFilter, setRegionFilter] = useState<RegionFilterKey>("all");
  const [resolvedMap, setResolvedMap] = useState<Record<string, ResolvedPlaceInfo>>({});
  const [selectedSiteId, setSelectedSiteId] = useState<string | null>(null);
  const [selectedMarker, setSelectedMarker] =
    useState<google.maps.marker.AdvancedMarkerElement | null>(null);
  const [mapTypeId, setMapTypeId] = useState<"terrain" | "hybrid" | "roadmap">("terrain");
  const [fitBoundsTrigger, setFitBoundsTrigger] = useState<number>(0);
  const [retryTrigger, setRetryTrigger] = useState<number>(0);
  const [loadingCount, setLoadingCount] = useState<number>(0);
  const [mapError, setMapError] = useState<string | null>(null);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [isLocatingUser, setIsLocatingUser] = useState<boolean>(false);
  const [locationNotice, setLocationNotice] = useState<string | null>(null);
  const [focusUserTrigger, setFocusUserTrigger] = useState<number>(0);

  useEffect(() => {
    setSelectedSiteId(null);
    setSelectedMarker(null);
    setRegionFilter("all");
    setMapError(null);
  }, [type]);

  const handleLocateMe = useCallback(() => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setLocationNotice("Location access is unavailable in this browser.");
      return;
    }
    setIsLocatingUser(true);
    setLocationNotice(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setIsLocatingUser(false);
        const coords = {
          lat: Number(pos.coords.latitude.toFixed(6)),
          lng: Number(pos.coords.longitude.toFixed(6)),
        };
        setUserLocation(coords);
        setFocusUserTrigger((n) => n + 1);
      },
      (err) => {
        setIsLocatingUser(false);
        setLocationNotice(
          err.code === 1
            ? "Location permission denied. Allow location access in your browser to show your position on the map."
            : "Unable to determine your current location right now."
        );
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  }, []);

  const handleClearUserLocation = useCallback(() => {
    setUserLocation(null);
    setLocationNotice(null);
  }, []);

  const visibleSites = useMemo(() => {
    if (type !== "shaktipeetha52" || regionFilter === "all") return allSites;
    return allSites.filter((s) => s.region === regionFilter);
  }, [type, regionFilter, allSites]);

  const handleSelectSite = useCallback(
    (site: SacredPilgrimageSite, marker?: google.maps.marker.AdvancedMarkerElement | null) => {
      setSelectedSiteId(site.id);
      setSelectedMarker(marker ?? null);
    },
    []
  );

  const handleCloseInfoWindow = useCallback(() => {
    setSelectedSiteId(null);
    setSelectedMarker(null);
  }, []);

  const handleResetView = useCallback(() => {
    setSelectedSiteId(null);
    setSelectedMarker(null);
    setRegionFilter("all");
    setFitBoundsTrigger((n) => n + 1);
  }, []);

  const handleRetryUnresolved = useCallback(() => {
    setMapError(null);
    setRetryTrigger((n) => n + 1);
  }, []);

  const handleRegionChange = useCallback((region: RegionFilterKey) => {
    setRegionFilter(region);
    setSelectedSiteId(null);
    setSelectedMarker(null);
    setFitBoundsTrigger((n) => n + 1);
  }, []);

  const selectedSite = useMemo(
    () => (selectedSiteId ? allSites.find((s) => s.id === selectedSiteId) || null : null),
    [selectedSiteId, allSites]
  );
  const selectedResolved = selectedSiteId ? resolvedMap[selectedSiteId] || null : null;
  const resolvedCount = allSites.filter((s) => Boolean(resolvedMap[s.id])).length;

  const meta = useMemo(() => {
    switch (type) {
      case "shaktipeetha":
        return {
          headingKn: "ಅಷ್ಟಾದಶ ಮಹಾ ಶಕ್ತಿಪೀಠಗಳ ನೈಜ ಭೂಪಟ (೧೮ ಪವಿತ್ರ ಕ್ಷೇತ್ರಗಳು)",
          headingEn: "Interactive Map of the 18 Maha Shakti Peethas",
          subtitle:
            "ನಕ್ಷೆಯಲ್ಲಿರುವ ಯಾವುದೇ ಸಂಖ್ಯೆಯ ಮೇಲೆ ಅಥವಾ ಕೆಳಗಿನ ಕ್ಷೇತ್ರಗಳ ಪಟ್ಟಿಯಲ್ಲಿ ಕ್ಲಿಕ್ ಮಾಡಿದರೆ ಆ ದೇವಿಯ ನಿಖರ ಸ್ಥಳ ಮತ್ತು ಸಂಪೂರ್ಣ ವಿವರ ತೆರೆದುಕೊಳ್ಳುತ್ತದೆ.",
          listTitle:
            "೧೮ ಶಕ್ತಿಪೀಠಗಳ ಪಟ್ಟಿ — ನಕ್ಷೆಯಲ್ಲಿ ನೋಡಲು ಮತ್ತು ವಿವರ ಓದಲು ಕ್ಲಿಕ್ ಮಾಡಿ (Click any Shakti Peetha):",
          bannerGradient: "from-[#7C2D12] via-[#9A3412] to-[#B45309]",
        };
      case "shaktipeetha52":
        return {
          headingKn: "೫೨ ಶಕ್ತಿಪೀಠಗಳ ಸಂಪೂರ್ಣ ನೈಜ ಭೂಪಟ (ದ್ವಿಪಂಚಾಶತ್ ಮಹಾಪೀಠಗಳು)",
          headingEn: "Interactive Map of All 52 Sacred Shakti Peethas",
          subtitle:
            "ಭಾರತ, ನೇಪಾಳ, ಬಾಂಗ್ಲಾದೇಶ, ಪಾಕಿಸ್ತಾನ, ಶ್ರೀಲಂಕಾ ಮತ್ತು ಟಿಬೆಟ್‌ನಾದ್ಯಂತ ನೆಲೆಸಿರುವ ಎಲ್ಲಾ ೫೨ ಶಕ್ತಿಪೀಠಗಳ ನಿಖರ ಸ್ಥಳ, ಸತೀ ಅಂಗ, ಶಕ್ತಿ ಮತ್ತು ಭೈರವ ವಿವರ.",
          listTitle:
            "೫೨ ಶಕ್ತಿಪೀಠಗಳ ಪಟ್ಟಿ — ನಕ್ಷೆಯಲ್ಲಿ ನೋಡಲು ಮತ್ತು ವಿವರ ಓದಲು ಕ್ಲಿಕ್ ಮಾಡಿ (Click any of the 52 Shakti Peethas):",
          bannerGradient: "from-[#881337] via-[#9A3412] to-[#B45309]",
        };
      case "yogini64":
        return {
          headingKn: "ಭಾರತದ ೬೪ ಯೋಗಿನೀ ದೇವಾಲಯಗಳ ನೈಜ ಭೂಪಟ (ಚೌಸಠ್ ಯೋಗಿನೀ ಕ್ಷೇತ್ರಗಳು)",
          headingEn: "Interactive Map of India's Historic 64 Yogini Temples",
          subtitle:
            "ಮಿತಾವಳಿ, ಭೇಡಾಘಾಟ್, ಖಜುರಾಹೋ, ಹೀರಾಪುರ, ರಾಣಿಪುರ-ಝರಿಯಾಲ್, ವಾರಾಣಸಿ, ಉಜ್ಜಯಿನಿ ಮುಂತಾದ ಪ್ರಮುಖ ಚೌಸಠ್ ಯೋಗಿನೀ ದೇವಾಲಯಗಳ ನಿಖರ ಸ್ಥಳ ಮತ್ತು ವಾಸ್ತುಶಿಲ್ಪ ವಿವರ.",
          listTitle:
            "ಪ್ರಮುಖ ೬೪ ಯೋಗಿನೀ ದೇವಾಲಯಗಳ ಪಟ್ಟಿ — ನಕ್ಷೆಯಲ್ಲಿ ನೋಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ (Click any Chausath Yogini Temple):",
          bannerGradient: "from-[#4C1D95] via-[#6D28D9] to-[#9A3412]",
        };
      case "jyotirlinga":
      default:
        return {
          headingKn: "ದ್ವಾದಶ ಜ್ಯೋತಿರ್ಲಿಂಗಗಳ ನೈಜ ಭೂಪಟ (೧೨ ಪವಿತ್ರ ಕ್ಷೇತ್ರಗಳು)",
          headingEn: "Interactive Map of the 12 Sacred Jyotirlingas",
          subtitle:
            "ನಕ್ಷೆಯಲ್ಲಿರುವ ಯಾವುದೇ ಸಂಖ್ಯೆಯ ಮೇಲೆ ಅಥವಾ ಕೆಳಗಿನ ಜ್ಯೋತಿರ್ಲಿಂಗಗಳ ಪಟ್ಟಿಯಲ್ಲಿ ಕ್ಲಿಕ್ ಮಾಡಿದರೆ ಆ ಶಿವಲಿಂಗದ ನಿಖರ ಸ್ಥಳ ಮತ್ತು ಸಂಪೂರ್ಣ ವಿವರ ತೆರೆದುಕೊಳ್ಳುತ್ತದೆ.",
          listTitle:
            "೧೨ ಜ್ಯೋತಿರ್ಲಿಂಗಗಳ ಪಟ್ಟಿ — ನಕ್ಷೆಯಲ್ಲಿ ನೋಡಲು ಮತ್ತು ವಿವರ ಓದಲು ಕ್ಲಿಕ್ ಮಾಡಿ (Click any Jyotirlinga):",
          bannerGradient: "from-[#7C2D12] via-[#9A3412] to-[#B45309]",
        };
    }
  }, [type]);

  return (
    <section
      aria-label={meta.headingEn}
      className="mt-8 rounded-2xl border-2 border-[#9A3412]/35 dark:border-amber-500/40 bg-white dark:bg-stone-900 shadow-sm overflow-hidden"
    >
      {/* Header Banner */}
      <div className={`px-4 sm:px-6 py-4 bg-gradient-to-r ${meta.bannerGradient} text-white`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Compass className="w-5 h-5 text-amber-200 shrink-0" />
              <h3 className="text-lg sm:text-xl font-bold font-serif-sacred tracking-wide">
                {meta.headingKn}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-amber-100/95 font-medium">
              {meta.headingEn} · {meta.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <div className="inline-flex items-center rounded-lg bg-black/25 p-0.5 border border-white/20 text-xs">
              <button
                type="button"
                onClick={() => setMapTypeId("terrain")}
                className={`px-2.5 py-1 rounded-md font-semibold transition-colors cursor-pointer ${
                  mapTypeId === "terrain"
                    ? "bg-amber-400 text-stone-950"
                    : "text-amber-100 hover:bg-white/10"
                }`}
              >
                <span className="inline-flex items-center gap-1">
                  <Layers className="w-3 h-3" />
                  ಭೂಪಟ (Terrain)
                </span>
              </button>
              <button
                type="button"
                onClick={() => setMapTypeId("hybrid")}
                className={`px-2.5 py-1 rounded-md font-semibold transition-colors cursor-pointer ${
                  mapTypeId === "hybrid"
                    ? "bg-amber-400 text-stone-950"
                    : "text-amber-100 hover:bg-white/10"
                }`}
              >
                ಉಪಗ್ರಹ (Satellite)
              </button>
              <button
                type="button"
                onClick={() => setMapTypeId("roadmap")}
                className={`px-2.5 py-1 rounded-md font-semibold transition-colors cursor-pointer ${
                  mapTypeId === "roadmap"
                    ? "bg-amber-400 text-stone-950"
                    : "text-amber-100 hover:bg-white/10"
                }`}
              >
                ನಕ್ಷೆ (Map)
              </button>
            </div>

            <button
              type="button"
              onClick={handleLocateMe}
              disabled={isLocatingUser}
              className="px-2.5 py-1.5 rounded-lg bg-blue-600/90 hover:bg-blue-600 border border-blue-200/40 text-xs font-semibold text-white inline-flex items-center gap-1 transition-colors cursor-pointer disabled:opacity-60"
              title="Show your current GPS location on Google Maps"
            >
              {isLocatingUser ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <LocateFixed className="w-3.5 h-3.5" />
              )}
              <span>{userLocation ? "ನನ್ನ ಸ್ಥಳ ✓ (Located)" : "ನನ್ನ ಸ್ಥಳ (My Location)"}</span>
            </button>

            {userLocation && (
              <button
                type="button"
                onClick={handleClearUserLocation}
                className="px-2 py-1.5 rounded-lg bg-black/30 hover:bg-black/45 border border-white/25 text-xs font-semibold text-amber-100 inline-flex items-center gap-1 transition-colors cursor-pointer"
                title="Clear your location pin from the map"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            <button
              type="button"
              onClick={handleResetView}
              className="px-2.5 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 border border-white/25 text-xs font-semibold text-white inline-flex items-center gap-1 transition-colors cursor-pointer"
              title="Show all sacred shrines on the map"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>ಎಲ್ಲಾ {allSites.length} ಕ್ಷೇತ್ರಗಳು (Show All)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Region Filter Strip for 52 Shakti Peethas */}
      {type === "shaktipeetha52" && (
        <div className="px-4 py-2.5 bg-stone-50 dark:bg-stone-900/90 border-b border-stone-200 dark:border-stone-800 flex flex-wrap items-center gap-1.5 text-xs">
          <span className="font-bold text-stone-700 dark:text-stone-300 mr-1">
            ಪ್ರದೇಶ ಆಯ್ಕೆ (Region):
          </span>
          {(
            [
              ["all", "ಎಲ್ಲಾ ೫೨ (All 52)"],
              ["north", "ಉತ್ತರ & ಹಿಮಾಲಯ (North)"],
              ["east", "ಪೂರ್ವ & ಬಂಗಾಳ-ಅಸ್ಸಾಂ (East)"],
              ["west", "ಪಶ್ಚಿಮ & ಮಧ್ಯ ಭಾರತ (West/Central)"],
              ["south", "ದಕ್ಷಿಣ ಭಾರತ (South)"],
              ["subcontinent", "ನೇಪಾಳ / ಬಾಂಗ್ಲಾ / ಲಂಕಾ / ಟಿಬೆಟ್ / ಪಾಕ್"],
            ] as [RegionFilterKey, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => handleRegionChange(key)}
              className={`px-2.5 py-1 rounded-lg border font-semibold transition-colors cursor-pointer ${
                regionFilter === key
                  ? "bg-[#9A3412] text-white border-[#9A3412]"
                  : "bg-white dark:bg-stone-800 text-stone-700 dark:text-stone-300 border-stone-300 dark:border-stone-700 hover:border-[#9A3412]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      {/* Loading / Error / Retry strip */}
      {(loadingCount > 0 || mapError || (MAPS_API_KEY && resolvedCount < allSites.length)) && (
        <div
          className={`px-4 py-2 text-xs flex flex-wrap items-center justify-between gap-2 border-b ${
            mapError
              ? "bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 border-amber-200 dark:border-amber-800"
              : "bg-stone-50 dark:bg-stone-800/70 text-stone-700 dark:text-stone-300 border-stone-200 dark:border-stone-700"
          }`}
        >
          <div className="flex items-center gap-2">
            {mapError ? (
              <>
                <AlertTriangle className="w-4 h-4 shrink-0 text-amber-600" />
                <span>{mapError}</span>
              </>
            ) : loadingCount > 0 ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-[#9A3412] dark:text-amber-400 shrink-0" />
                <span>
                  Google Maps ಮೂಲಕ ಪವಿತ್ರ ಕ್ಷೇತ್ರಗಳ ನಿಖರ ಸ್ಥಳಗಳನ್ನು ಗುರುತಿಸಲಾಗುತ್ತಿದೆ... ({resolvedCount}/{allSites.length})
                </span>
              </>
            ) : (
              <>
                <MapPin className="w-4 h-4 shrink-0 text-[#9A3412] dark:text-amber-400" />
                <span>
                  {resolvedCount}/{allSites.length} ಸ್ಥಳಗಳನ್ನು ಗುರುತಿಸಲಾಗಿದೆ · ಉಳಿದ ಕ್ಷೇತ್ರಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಮರುಪ್ರಯತ್ನಿಸಿ.
                </span>
              </>
            )}
          </div>
          <div className="flex items-center gap-2">
            {loadingCount === 0 && resolvedCount < allSites.length && (
              <button
                type="button"
                onClick={handleRetryUnresolved}
                className="px-2.5 py-1 rounded-md bg-[#9A3412] hover:bg-[#7C2D12] text-white font-semibold cursor-pointer"
              >
                ↺ Retry Missing ({allSites.length - resolvedCount})
              </button>
            )}
            <span className="font-mono font-bold text-[#9A3412] dark:text-amber-400">
              {resolvedCount}/{allSites.length}
            </span>
          </div>
        </div>
      )}

      {locationNotice && (
        <div className="px-4 py-2 text-xs bg-blue-50 dark:bg-blue-950/40 text-blue-900 dark:text-blue-200 border-b border-blue-200 dark:border-blue-800 flex items-center justify-between gap-2">
          <span>📍 {locationNotice}</span>
          <button
            type="button"
            onClick={() => setLocationNotice(null)}
            className="text-blue-700 dark:text-blue-300 font-semibold cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {/* Realistic Interactive Google Map Container (Explicit Height per CF2) */}
      <div className="relative w-full h-[460px] sm:h-[540px] bg-stone-100 dark:bg-stone-950">
        {MAPS_API_KEY ? (
          <PilgrimageMapInner
            type={type}
            allSites={allSites}
            visibleSites={visibleSites}
            resolvedMap={resolvedMap}
            setResolvedMap={setResolvedMap}
            selectedSiteId={selectedSiteId}
            onSelectSite={handleSelectSite}
            selectedMarker={selectedMarker}
            onCloseInfoWindow={handleCloseInfoWindow}
            mapTypeId={mapTypeId}
            fitBoundsTrigger={fitBoundsTrigger}
            retryTrigger={retryTrigger}
            setLoadingCount={setLoadingCount}
            setMapError={setMapError}
            userLocation={userLocation}
            focusUserTrigger={focusUserTrigger}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-stone-600 dark:text-stone-400 space-y-2">
            <MapPin className="w-8 h-8 text-[#9A3412] dark:text-amber-400" />
            <p className="text-sm font-semibold">
              Google Maps API Key is not configured in this environment.
            </p>
            <p className="text-xs max-w-md">
              Select any shrine below to view its sacred details and open its exact temple location directly in Google Maps.
            </p>
          </div>
        )}
      </div>

      {/* Selected Shrine Detailed Explanation Panel */}
      {selectedSite && (
        <div className="p-4 sm:p-6 bg-[#FBF8F3] dark:bg-stone-800/80 border-t-2 border-[#9A3412]/40 dark:border-amber-500/40 space-y-3">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <div
                style={{ backgroundColor: getMarkerThemeColor(type, false) }}
                className="w-10 h-10 rounded-xl text-white font-mono font-extrabold text-base flex items-center justify-center shrink-0 shadow-xs"
              >
                {selectedSite.number}
              </div>
              <div>
                <h4 className="text-base sm:text-lg font-bold text-[#9A3412] dark:text-amber-300 font-serif-sacred leading-snug">
                  {selectedSite.deityKn}{" "}
                  <span className="text-stone-700 dark:text-stone-300 font-sans text-sm font-semibold">
                    — {selectedSite.deityEn}
                  </span>
                </h4>
                <div className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 font-medium flex flex-wrap items-center gap-1.5 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-[#9A3412] dark:text-amber-400 shrink-0" />
                  <span>
                    {selectedSite.kshetraKn}, {selectedSite.stateOrCountryKn}
                  </span>
                  <span className="text-stone-400">·</span>
                  <span>
                    {selectedSite.kshetraEn}, {selectedSite.stateOrCountryEn}
                  </span>
                </div>
              </div>
            </div>

            <a
              href={
                userLocation && selectedResolved
                  ? `https://www.google.com/maps/dir/?api=1&origin=${userLocation.lat},${userLocation.lng}&destination=${encodeURIComponent(
                      selectedSite.placeQuery
                    )}${selectedResolved.placeId ? `&destination_place_id=${encodeURIComponent(selectedResolved.placeId)}` : ""}`
                  : selectedResolved?.googleMapsURI ||
                    (selectedResolved?.placeId
                      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                          selectedSite.placeQuery
                        )}&query_place_id=${encodeURIComponent(selectedResolved.placeId)}`
                      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                          selectedSite.placeQuery
                        )}`)
              }
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-xl bg-[#9A3412] hover:bg-[#7C2D12] text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors shadow-xs shrink-0"
            >
              <span>
                {userLocation && selectedResolved
                  ? `ದಾರಿ ನೋಡಿ (~${computeDistanceKm(userLocation, { lat: selectedResolved.lat, lng: selectedResolved.lng }).toLocaleString()} km)`
                  : "Google Maps ನಲ್ಲಿ ದಾರಿ ನೋಡಿ (Open in Maps)"}
              </span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {selectedSite.extraBadgeKn && (
            <div className="rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-700/60 px-3.5 py-2 text-xs sm:text-sm text-purple-950 dark:text-purple-200 font-semibold">
              {selectedSite.extraBadgeKn}
              {selectedSite.extraBadgeEn && (
                <span className="block text-xs font-normal text-purple-800/80 dark:text-purple-300/90 mt-0.5">
                  {selectedSite.extraBadgeEn}
                </span>
              )}
            </div>
          )}

          <div className="rounded-xl bg-amber-50/90 dark:bg-stone-900 border border-amber-300/60 dark:border-amber-600/40 px-3.5 py-2.5 flex flex-wrap items-center gap-2 text-xs sm:text-sm">
            <BookOpen className="w-4 h-4 text-[#9A3412] dark:text-amber-400 shrink-0" />
            <span className="font-bold text-[#9A3412] dark:text-amber-300">
              ಶ್ಲೋಕ #{selectedSite.stanzaNumber}:
            </span>
            <span className="font-serif-sacred font-semibold text-stone-900 dark:text-stone-100">
              “{selectedSite.verseExcerptKn}”
            </span>
          </div>

          <div className="space-y-2">
            <p className="text-sm sm:text-base leading-relaxed text-stone-800 dark:text-stone-100">
              {selectedSite.sacredDetailKn}
            </p>
            <p className="text-xs sm:text-sm leading-relaxed text-stone-600 dark:text-stone-400 pt-2 border-t border-stone-200 dark:border-stone-700">
              <strong className="text-stone-700 dark:text-stone-300">Details: </strong>
              {selectedSite.sacredDetailEn}
            </p>
            {selectedResolved?.formattedAddress && (
              <p className="text-xs text-stone-500 dark:text-stone-400 pt-1">
                <strong>Verified Temple Location: </strong>
                {selectedResolved.displayName ? `${selectedResolved.displayName}, ` : ""}
                {selectedResolved.formattedAddress}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Interactive Numbered Shrine Directory */}
      <div className="p-4 sm:p-5 bg-stone-50/80 dark:bg-stone-950/60 border-t border-stone-200 dark:border-stone-800 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-stone-800 dark:text-stone-200">
            <Sparkles className="w-4 h-4 text-[#9A3412] dark:text-amber-400" />
            <span>{meta.listTitle}</span>
          </div>
          <span className="text-xs font-mono text-stone-500 dark:text-stone-400">
            {visibleSites.length} / {allSites.length}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-[420px] overflow-y-auto pr-1">
          {visibleSites.map((site) => {
            const isActive = selectedSiteId === site.id;
            return (
              <button
                key={site.id}
                type="button"
                onClick={() => handleSelectSite(site, null)}
                className={`text-left rounded-xl border px-3 py-2.5 transition-all flex items-start gap-2.5 cursor-pointer ${
                  isActive
                    ? "border-[#9A3412] bg-[#9A3412] text-white shadow-sm"
                    : "border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 text-stone-800 dark:text-stone-200 hover:border-[#9A3412]/70 dark:hover:border-amber-500/70"
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full font-mono text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5 ${
                    isActive
                      ? "bg-amber-300 text-stone-950"
                      : "bg-[#9A3412]/12 dark:bg-amber-500/20 text-[#9A3412] dark:text-amber-300"
                  }`}
                >
                  {site.number}
                </span>
                <div className="min-w-0 flex-1">
                  <div
                    className={`text-xs sm:text-sm font-bold leading-snug truncate ${
                      isActive ? "text-white" : "text-stone-900 dark:text-stone-100"
                    }`}
                  >
                    {site.deityKn}
                  </div>
                  <div
                    className={`text-[11px] leading-snug truncate ${
                      isActive ? "text-amber-100" : "text-stone-500 dark:text-stone-400"
                    }`}
                  >
                    {site.kshetraKn} · {site.stateOrCountryKn}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
