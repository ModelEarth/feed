# Georgia Music Trivia

There are 30 multiple-choice questions about Georgia music across 12 cities: Albany, Athens, Atlanta, Augusta, Columbus, Decatur, Leesburg, Macon, Monticello, Newnan, Savannah and Statesboro. They're in [georgia-music-trivia-all.csv](georgia-music-trivia-all.csv).

The voice interface asks them aloud (engine/js/trivia.js, from the Music tab beside the talk circle). The clip plays before and after each guess. The voice chat's play-pause button pauses it.

The Music tab's **Play Music** button plays all the clips in turn. The talk circle moves to the right and shows each song's image behind its title, with arrows to move through them. That's 28 songs: two rows share Ray Charles's "Georgia on My Mind", and "Bo-Weevil Blues" is skipped, since it has no clip yet. Claude sets each song's background: mood colors from its theme, or the Earth map when the song is about weather, water or a place, such as "Tennessee" or "Chattahoochee".

## Columns

City, Question, Possible Answers (separated by |), Correct Answer, Artist (Musician/Band), Song, Year, Genre, Georgia Connection, Audio Source, Audio Clip Lookup URL, Rights / License, Reference, Image and Image Credit.

Every correct answer was checked to be among its possible answers. After a guess, Claude mentions one of the Artist, Song, Year, Genre or Georgia Connection facts.

## Images

Each song's Image is a link to a picture on Wikimedia Commons, not a copy kept here. They're public domain, CC0, or CC BY or CC BY-SA, which ask for credit, so each has an Image Credit (photographer, license), shown when the pointer rests on the circle. Each one is under 800K. Commons' 500px or 960px thumbnails are used where the original is larger. The two rows for "Georgia on My Mind" share a picture.

## Where the Clips Come From

**Songs still under copyright (25 rows).** Each row has an iTunes Search API address, which needs no key. The page looks it up when the question is asked and plays the `previewUrl` of the best match, a 30-second preview. Apple's terms require sound samples from the API to be shown near a store badge, so a "Listen on Apple Music" link shows beside the clip, linking to the song.

A search's first result can be a live recording, a cover or nothing at all. For example, "Ramblin' Man" returns a 1973 live version first, "Accentuate the Positive" returns a Dr. John cover, and Brenda Lee's search returns nothing with `limit=1`. So the page asks for 25 results and picks the one whose artist and song match the row, isn't live, karaoke or a cover, and was released nearest the row's Year.

Blind Willie McTell's 1928 "Statesboro Blues" is still under copyright in the US, so its row uses the iTunes preview too.

**Early recordings (5 rows).** These are by Fiddlin' John Carson (1923), Riley Puckett with Gid Tanner (1924) and Ma Rainey (1923 and 1924). Sound recordings published before January 1, 1925 are in the public domain in the United States under the Classics Protection and Access Act (17 U.S.C. § 1401), so these files can be downloaded and kept.

- **Carson, "The Little Old Log Cabin in the Lane":** the MP3 of the Wikimedia Commons file (LittleOldCabinInTheLane.ogg).
- **Puckett with Tanner:** the archive.org item RileyPuckett-LittleOldLogCabinInTheLane, whose MP3 the page finds.
- **Rainey, "See See Rider Blues":** the archive.org item JV-1265-1924 (Paramount 12252, with Louis Armstrong).
- **Rainey, "Bo-Weevil Blues":** no recording found yet. The archive.org search finds only Bessie Smith's 1924 "Bo-Weavil Blues", so this question is asked without a clip. Rainey's 1923 Paramount release may be spelled "Bo-Weavil" if a copy turns up.

The Audio Clip Lookup URL can be an iTunes search, an archive.org item, file or search, or any direct audio file.
