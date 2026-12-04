import { z } from "zod";

const idSchema = z.string().regex(/^[a-z0-9-]+$/);

export const trackSchema = z.object({
  id: idSchema,
  title: z.string().min(1),
  artistId: idSchema,
  genreIds: z.array(idSchema).min(1),
  language: z.string().min(2),
  year: z.number().int().min(1900).max(2100).nullable(),
  album: z.string().min(1).optional(),
  duration: z.number().positive(),
  filePath: z.string().min(1),
  coverArt: z.string().startsWith("/"),
  description: z.string().max(500),
  explicit: z.boolean(),
  featured: z.boolean(),
  licenseStatus: z.enum(["licensed", "pending", "unlicensed"]),
});

export const artistSchema = z.object({
  id: idSchema,
  name: z.string().min(1),
  description: z.string().max(500),
});

export const genreSchema = z.object({
  id: idSchema,
  name: z.string().min(1),
  description: z.string().max(240),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/),
});

export const cultureSchema = z.object({
  id: idSchema,
  title: z.string().min(1),
  category: z.enum(["instrument", "dance", "language", "history"]),
  summary: z.string().max(300),
  body: z.string().max(1000),
});

export const catalogueSchema = z
  .object({
    tracks: z.array(trackSchema).max(500),
    artists: z.array(artistSchema),
    genres: z.array(genreSchema),
    culture: z.array(cultureSchema),
  })
  .superRefine((data, context) => {
    const artistIds = new Set(data.artists.map((artist) => artist.id));
    const genreIds = new Set(data.genres.map((genre) => genre.id));
    const trackIds = new Set<string>();
    const creditedArtistIds = new Set(data.tracks.map((track) => track.artistId));

    data.artists.forEach((artist, index) => {
      if (!creditedArtistIds.has(artist.id)) {
        context.addIssue({
          code: "custom",
          path: ["artists", index, "id"],
          message: `Artist has no catalogue tracks: ${artist.id}`,
        });
      }
    });

    data.tracks.forEach((track, index) => {
      if (trackIds.has(track.id)) {
        context.addIssue({
          code: "custom",
          path: ["tracks", index, "id"],
          message: `Duplicate track id: ${track.id}`,
        });
      }
      trackIds.add(track.id);

      if (!artistIds.has(track.artistId)) {
        context.addIssue({
          code: "custom",
          path: ["tracks", index, "artistId"],
          message: `Unknown artist id: ${track.artistId}`,
        });
      }

      track.genreIds.forEach((genreId) => {
        if (!genreIds.has(genreId)) {
          context.addIssue({
            code: "custom",
            path: ["tracks", index, "genreIds"],
            message: `Unknown genre id: ${genreId}`,
          });
        }
      });
    });
  });

export type Catalogue = z.infer<typeof catalogueSchema>;
export type Track = z.infer<typeof trackSchema>;
