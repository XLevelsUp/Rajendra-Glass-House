import type { InstagramReel } from "@/types";

/**
 * Number of reels rendered by the showcase. The layout is built around an odd
 * count so the newest reel can sit dead centre — changing this to an even
 * number will break that symmetry.
 */
export const REEL_COUNT = 5;

/** How long (seconds) a successful API response is reused. */
const REVALIDATE_SECONDS = 3600;

const GRAPH_VERSION = "v21.0";

/**
 * Instagram Login tokens (the `IGAA…` form) authenticate against
 * graph.instagram.com — NOT graph.facebook.com, which rejects them with
 * "Cannot parse access token".
 */
const GRAPH_HOST = "https://graph.instagram.com";

/** Posts requested per page while hunting for reels. */
const PAGE_SIZE = 50;

/**
 * Cap on pagination. The media edge mixes images and carousels in with reels,
 * so a photo-heavy run can bury older reels several pages deep — but we still
 * need a hard stop so a reel-less account can't spin forever.
 */
const MAX_PAGES = 5;

interface GraphMediaItem {
  id: string;
  caption?: string;
  media_type: string;
  media_url?: string;
  thumbnail_url?: string;
  permalink: string;
  timestamp: string;
}

interface GraphMediaResponse {
  data?: GraphMediaItem[];
  paging?: { next?: string };
  error?: { message?: string; code?: number };
}

/**
 * Reels are returned as media_type VIDEO; the API exposes no reels-only
 * filter, so callers must narrow the media edge themselves.
 */
function toReel(item: GraphMediaItem): InstagramReel | null {
  if (item.media_type !== "VIDEO") return null;

  // For videos, thumbnail_url is the poster frame and media_url is the stream.
  const thumbnailUrl = item.thumbnail_url ?? item.media_url;
  if (!thumbnailUrl) return null;

  return {
    id: item.id,
    permalink: item.permalink,
    thumbnailUrl,
    caption: item.caption?.trim() ?? "",
    timestamp: item.timestamp,
    // hasVideo, not the URL itself: Instagram's signed media URLs are long
    // enough that React's Flight serializer hoists them into its dedup table,
    // so the client received a reference string ("$1c") as the <video> src.
    // The client asks /api/instagram/video/[id] for the real URL instead.
    hasVideo: Boolean(item.media_url),
  };
}

/**
 * Looks up a single reel's current signed video URL.
 *
 * Kept separate from getRecentReels so the URL is resolved at request time —
 * these URLs expire after a few hours, well inside the page's revalidation
 * window. Returns null if the id isn't a reel we serve or the API fails.
 */
export async function getReelVideoUrl(id: string): Promise<string | null> {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) return null;

  const url =
    `${GRAPH_HOST}/${GRAPH_VERSION}/${encodeURIComponent(id)}` +
    `?fields=media_url,media_type&access_token=${encodeURIComponent(token)}`;

  try {
    // Both calls are independent, so run them concurrently: awaiting the
    // showcase list first would add its full latency (~1.2s cold) in front of
    // the lookup, stalling first playback by that much.
    //
    // The list is still what authorises the request — only ids in the current
    // showcase resolve, so this can't proxy arbitrary media from the account.
    const [reels, res] = await Promise.all([
      getRecentReels(),
      // Short cache: absorbs repeat hits while staying far inside the signed
      // URL's lifetime.
      fetch(url, { next: { revalidate: 600 } }),
    ]);

    if (!reels.some((reel) => reel.id === id)) return null;
    if (!res.ok) return null;

    const json = (await res.json()) as GraphMediaItem & {
      error?: { message?: string };
    };
    if (json.error || json.media_type !== "VIDEO") return null;

    return json.media_url ?? null;
  } catch (error) {
    console.error(`[instagram] Failed to resolve video for ${id}.`, error);
    return null;
  }
}

/**
 * Fetches the most recent reels from the Instagram Graph API.
 *
 * Returns an empty array on any failure — missing credentials, an API error,
 * or a history with no reels. The showcase treats that as "render nothing",
 * so the section disappears rather than showing stale or placeholder content.
 */
export async function getRecentReels(): Promise<InstagramReel[]> {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;

  if (!token) {
    console.warn("[instagram] INSTAGRAM_ACCESS_TOKEN not set; hiding section.");
    return [];
  }

  const fields = [
    "id",
    "caption",
    "media_type",
    "media_url",
    "thumbnail_url",
    "permalink",
    "timestamp",
  ].join(",");

  let url =
    `${GRAPH_HOST}/${GRAPH_VERSION}/me/media` +
    `?fields=${fields}&limit=${PAGE_SIZE}&access_token=${encodeURIComponent(token)}`;

  const reels: InstagramReel[] = [];

  try {
    for (let page = 0; page < MAX_PAGES && reels.length < REEL_COUNT; page++) {
      const res = await fetch(url, { next: { revalidate: REVALIDATE_SECONDS } });

      if (!res.ok) {
        console.error(`[instagram] API responded ${res.status}; hiding section.`);
        return [];
      }

      const json = (await res.json()) as GraphMediaResponse;

      if (json.error) {
        console.error(
          `[instagram] API error: ${json.error.message ?? "unknown"}; hiding section.`
        );
        return [];
      }

      for (const item of json.data ?? []) {
        const reel = toReel(item);
        if (reel) reels.push(reel);
      }

      if (!json.paging?.next) break;
      url = json.paging.next;
    }
  } catch (error) {
    console.error("[instagram] Failed to fetch reels; hiding section.", error);
    return [];
  }

  // The media edge returns newest-first, but paging across a mixed feed means
  // we can't rely on that ordering holding once pages are concatenated.
  return reels
    .sort(
      (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    )
    .slice(0, REEL_COUNT);
}
