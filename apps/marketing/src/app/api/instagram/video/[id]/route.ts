import { NextResponse } from "next/server";
import { getReelVideoUrl } from "@/lib/instagram";

/**
 * Resolves a reel's playable video URL at request time and redirects to it.
 *
 * Why this exists rather than embedding media_url in the page:
 *
 *  1. Instagram's signed media URLs are long enough that React's Flight
 *     serializer hoists them into its dedup table, so the client received the
 *     literal reference string ("$1c") as the <video> src and every reel failed
 *     with MEDIA_ELEMENT_ERROR.
 *  2. Those signed URLs expire after a few hours. A URL baked into an
 *     hourly-revalidated page would go stale between regenerations even if it
 *     did serialize correctly.
 *
 * Resolving here keeps the page payload small and the URL always fresh.
 */
export async function GET(
  _request: Request,
  { params }: { params: { id: string } }
) {
  const videoUrl = await getReelVideoUrl(params.id);

  if (!videoUrl) {
    return new NextResponse("Reel video not found", { status: 404 });
  }

  // 307 preserves the browser's Range request, which <video> relies on for
  // seeking and progressive playback.
  return NextResponse.redirect(videoUrl, 307);
}
