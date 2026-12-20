// Turns the player's items into the slides shown in the swiper strip below it.
// playerIndex is the slide's position in the player's own list, so a click on the strip can find its item.
const videoUrl = /youtube|youtu\.be|vimeo|\.(mp4|webm|mov|m3u8)(\?|$)/i;

export const toStripSlides = (items = []) =>
  items.flatMap((item, playerIndex) => {
    const isPicture = item?.url && !item.isError && item.type !== "page" && !videoUrl.test(item.url);
    return isPicture
      ? [{ url: item.url, title: item.title, explanation: item.text, media_type: "image", playerIndex }]
      : [];
  });

// Two lists with the same pictures in the same order get the same signature, so the strip is only sent a list when it changes.
export const stripSignature = (slides) => slides.map((slide) => slide.url).join("|");
