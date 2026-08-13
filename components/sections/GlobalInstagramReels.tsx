/**
 * GlobalInstagramReels
 *
 * Server component — fetches reels once per revalidation window and renders
 * the InstagramReels section. Placed in the root layout so it appears on
 * every page above the footer automatically.
 */
import { getRecentReels } from "@/lib/instagram";
import { InstagramReels } from "@/components/sections/InstagramReels";

export async function GlobalInstagramReels() {
  const reels = await getRecentReels();
  return <InstagramReels reels={reels} />;
}
