// A Dog's One-Line Yelp Review — one line, a dog's Yelp review.
//
// A Yelp review has a shape: stars, then the verdict. The dog gives
// one star to the vacuum and five to the couch, and the review's real
// complaint is that the human keeps leaving. Belly rubs recommended;
// goodbyes not.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "One star for the vacuum, five stars for the couch, and the human keeps abandoning me — would recommend the belly rubs, not the goodbyes.";

const outputDir = process.argv[3] ?? "/output";

// The gate refuses anything outside 1 to 200 characters, so fail
// loudly here rather than ship an invalid entry.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`dog line is ${LINE.length} characters, outside the 1-200 cap`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");
