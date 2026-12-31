// Searches NASA's Image and Video Library and returns items shaped like the player's own: { url, text, title }.
// The feed's usual NASA source (Astronomy Picture of the Day) ignores search terms, so this is a separate source.
const SEARCH_URL = "https://images-api.nasa.gov/search";

const stripTags = (text = "") => text.replace(/<[^>]*>/g, "").trim();

// Prefers the medium picture: big enough for the player, much lighter than the original.
const pickPictureUrl = (links = []) =>
  (links.find((link) => /~medium\./.test(link.href)) || links.find((link) => link.rel === "canonical") || links[0])?.href;

export const toSearchItems = (json) =>
  (json?.collection?.items ?? []).flatMap((item) => {
    const info = item.data?.[0];
    const url = pickPictureUrl(item.links);
    if (!url || info?.media_type !== "image") return [];
    return [{ url, title: info.title, text: stripTags(info.description) || "No description available" }];
  });

export const searchNasaImages = async (term, limit = 20, fetchFn = fetch) => {
  const query = new URLSearchParams({ q: term, media_type: "image", page_size: String(limit) });
  const response = await fetchFn(`${SEARCH_URL}?${query}`);
  if (!response.ok) throw new Error(`NASA image search failed (${response.status})`);
  return toSearchItems(await response.json());
};
