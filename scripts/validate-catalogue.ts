import { catalogue, playableTracks } from "../lib/catalogue";

if (catalogue.tracks.length !== 20) {
  throw new Error(`Expected 20 starter tracks, received ${catalogue.tracks.length}.`);
}

if (playableTracks.length !== 0) {
  throw new Error("Unlicensed or explicit starter tracks must not be playable.");
}

console.info(
  `Catalogue valid: ${catalogue.tracks.length} sample tracks, ${catalogue.artists.length} artists, ${catalogue.genres.length} genres, ${catalogue.culture.length} culture entries; 0 playable until licensed.`,
);