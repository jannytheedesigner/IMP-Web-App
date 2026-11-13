import artists from "../../content/data/artists.json";
import catalog from "../../content/data/catalog.json";
import culture from "../../content/data/culture.json";
import genres from "../../content/data/genres.json";
import { catalogueSchema, type Catalogue } from "./schema";

export const catalogue: Catalogue = catalogueSchema.parse({
  tracks: catalog,
  artists,
  genres,
  culture,
});

export const playableTracks = catalogue.tracks.filter(
  (track) => track.licenseStatus === "licensed" && !track.explicit,
);