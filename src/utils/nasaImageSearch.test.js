import test from "node:test";
import assert from "node:assert/strict";
import { toSearchItems, searchNasaImages } from "./nasaImageSearch.js";

const hit = (overrides = {}) => ({
  data: [{ title: "A Christmas Crater", description: "A <b>bright</b> crater", media_type: "image" }],
  links: [
    { href: "https://x.org/a~small.jpg", rel: "alternate" },
    { href: "https://x.org/a~medium.jpg", rel: "alternate" },
    { href: "https://x.org/a~orig.jpg", rel: "canonical" },
  ],
  ...overrides,
});

test("turns a hit into a player item, using the medium picture and plain-text description", () => {
  const items = toSearchItems({ collection: { items: [hit()] } });
  assert.deepEqual(items, [{ url: "https://x.org/a~medium.jpg", title: "A Christmas Crater", text: "A bright crater" }]);
});

test("falls back to the original, then the first link, when there is no medium picture", () => {
  const noMedium = hit({ links: [{ href: "u1", rel: "preview" }, { href: "u2", rel: "canonical" }] });
  const onlyOne = hit({ links: [{ href: "u3", rel: "preview" }] });
  assert.equal(toSearchItems({ collection: { items: [noMedium] } })[0].url, "u2");
  assert.equal(toSearchItems({ collection: { items: [onlyOne] } })[0].url, "u3");
});

test("skips hits with no picture or that are not images, and handles missing data", () => {
  const video = hit({ data: [{ title: "V", media_type: "video" }] });
  const noLinks = hit({ links: undefined });
  assert.deepEqual(toSearchItems({ collection: { items: [video, noLinks] } }), []);
  assert.deepEqual(toSearchItems({}), []);
  assert.deepEqual(toSearchItems(undefined), []);
});

test("uses a placeholder when a hit has no description", () => {
  const items = toSearchItems({ collection: { items: [hit({ data: [{ title: "T", media_type: "image" }] })] } });
  assert.equal(items[0].text, "No description available");
});

test("searchNasaImages sends the term and image filter, and returns items", async () => {
  let requested;
  const fakeFetch = async (url) => {
    requested = new URL(url);
    return { ok: true, json: async () => ({ collection: { items: [hit()] } }) };
  };
  const items = await searchNasaImages("santa claus", 5, fakeFetch);
  assert.equal(requested.searchParams.get("q"), "santa claus");
  assert.equal(requested.searchParams.get("media_type"), "image");
  assert.equal(requested.searchParams.get("page_size"), "5");
  assert.equal(items.length, 1);
});

test("searchNasaImages throws when NASA answers with an error", async () => {
  await assert.rejects(searchNasaImages("x", 5, async () => ({ ok: false, status: 503 })), /503/);
});
