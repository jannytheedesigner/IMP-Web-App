import { catalogue, playableTracks } from "../lib/catalogue";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

if (catalogue.tracks.length !== 53) {
  throw new Error(`Expected 53 catalogue tracks, received ${catalogue.tracks.length}.`);
}

if (playableTracks.length !== 53) {
  throw new Error(`Expected 53 rights-cleared playable tracks, received ${playableTracks.length}.`);
}

const expectedPlayableByGenre = {
  amapiano: 14,
  gospel: 10,
  "afro-dancehall": 1,
  "hip-hop-urban": 19,
  reggae: 8,
  afrobeat: 1,
};

for (const [genreId, expectedCount] of Object.entries(expectedPlayableByGenre)) {
  const actualCount = playableTracks.filter((track) => track.genreIds.includes(genreId)).length;
  if (actualCount !== expectedCount) {
    throw new Error(
      `Expected ${expectedCount} playable ${genreId} tracks, received ${actualCount}.`,
    );
  }
}

for (const track of playableTracks) {
  const assetPath = resolve("public", track.filePath.replace(/^\/+/, ""));
  if (!existsSync(assetPath)) {
    throw new Error(`Playable audio file is missing for "${track.title}": ${assetPath}`);
  }
}

console.info(
  `Catalogue valid: ${catalogue.tracks.length} tracks, ${playableTracks.length} playable, ${catalogue.artists.length} artists, ${catalogue.genres.length} genres, ${catalogue.culture.length} culture entries.`,
);