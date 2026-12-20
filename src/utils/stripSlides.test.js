import test from "node:test";
import assert from "node:assert/strict";
import { toStripSlides, stripSignature } from "./stripSlides.js";

test("keeps pictures and renames the description field", () => {
  const slides = toStripSlides([{ url: "https://x.org/a.jpg", title: "A", text: "About A" }]);
  assert.deepEqual(slides, [
    { url: "https://x.org/a.jpg", title: "A", explanation: "About A", media_type: "image", playerIndex: 0 },
  ]);
});

test("skips errors, pages, videos and items with no url, but keeps the player position", () => {
  const slides = toStripSlides([
    { url: null, title: "Failed", isError: true },
    { url: "https://x.org/page.html", type: "page", title: "Page" },
    { url: "https://www.youtube.com/embed/abcdefghijk", title: "Video" },
    { url: "https://x.org/b.jpg", title: "B", text: "About B" },
  ]);
  assert.equal(slides.length, 1);
  assert.equal(slides[0].playerIndex, 3);
});

test("returns no slides for an empty or missing list", () => {
  assert.deepEqual(toStripSlides([]), []);
  assert.deepEqual(toStripSlides(undefined), []);
});

test("signature changes with the pictures, not with the descriptions", () => {
  const a = toStripSlides([{ url: "u1", title: "A", text: "x" }, { url: "u2", title: "B", text: "y" }]);
  const sameUrls = toStripSlides([{ url: "u1", title: "A2", text: "z" }, { url: "u2", title: "B2", text: "w" }]);
  const other = toStripSlides([{ url: "u2", title: "B", text: "y" }, { url: "u1", title: "A", text: "x" }]);
  assert.equal(stripSignature(a), stripSignature(sameUrls));
  assert.notEqual(stripSignature(a), stripSignature(other));
});
