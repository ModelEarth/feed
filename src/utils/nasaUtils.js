// Copied from webroot/swiper src/utils/utils.js @ 9995ca44946f8ee2467fe7eeee15b10edfb3f760
// APOD moved to science.nasa.gov. api.nasa.gov/planetary/apod now returns NASA logo placeholders.
const APOD_API = "https://science.nasa.gov/wp-json/wp/v2/apod-basic";
const APOD_FIRST_DAY = Date.UTC(2007, 0, 1);
const APOD_FIELDS = "date,title,media_type,hdurl,explanation,copyright,permalink";
const APOD_NO_IMAGE = "news-thumbnail";

const htmlToText = (html) =>
  new DOMParser().parseFromString(html || "", "text/html").body.textContent.trim();

const randomApodDates = (count) => {
  const days = Math.floor((Date.now() - APOD_FIRST_DAY) / 86400000);
  const dates = new Set();
  while (dates.size < Math.min(count, days)) {
    const date = new Date(APOD_FIRST_DAY + Math.floor(Math.random() * days) * 86400000);
    dates.add(date.toISOString().slice(2, 10).replace(/-/g, "")); // YYMMDD
  }
  return [...dates];
};

const fetchApodDay = async (yymmdd) => {
  const response = await fetch(`${APOD_API}/${yymmdd}?_fields=${APOD_FIELDS}`);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  const apod = await response.json();
  const image = {
    date: apod.date,
    title: htmlToText(apod.title),
    media_type: apod.media_type,
    explanation: htmlToText(apod.explanation)
      .replace(/^Explanation:\s*/, "")
      .replace(/\s*Tomorrow's picture:.*$/s, "")
      .replace(/\s+([,.;:)!?])/g, "$1")
      .replace(/\(\s+/g, "("),
    copyright: htmlToText(apod.copyright)
      .replace(/^(Image|Video|Illustration)?\s*Credits?[^:]{0,30}:\s*/i, "")
      .replace(/\s+([,.;:)])/g, "$1")
      .replace(/\(\s+/g, "("),
    url: apod.hdurl,
    hdurl: apod.hdurl?.split("?")[0],
    permalink: apod.permalink,
  };
  if (apod.media_type === "video") {
    const html = await fetch(`${APOD_API}/${yymmdd}?_fields=basic_html`).then((r) => r.json());
    const src = html.basic_html?.match(/<iframe[^>]*src="([^"]+)"/i)?.[1];
    if (!src) return null;
    image.url = src.startsWith("//") ? "https:" + src : src;
  } else if (!apod.hdurl || apod.hdurl.includes(APOD_NO_IMAGE)) {
    return null;
  }
  return image;
};

// Fetches `count` random APOD items. Over-requests to cover days with no image.
export const fetchNasaItems = async (count) => {
  const results = await Promise.allSettled(
    randomApodDates(Math.ceil(count * 1.2) + 2).map(fetchApodDay)
  );
  results
    .filter((r) => r.status === "rejected")
    .forEach((r) => console.error("Failed to fetch APOD:", r.reason));
  return results.map((r) => r.value).filter(Boolean).slice(0, count);
};
