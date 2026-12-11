import { catalogue, playableTracks } from "../lib/catalogue";

export type Screen =
  | "attract"
  | "home"
  | "genres"
  | "tracks"
  | "artists"
  | "artist"
  | "now"
  | "search"
  | "culture"
  | "culture-detail"
  | "instrument"
  | "about"
  | "sources"
  | "system"
  | "admin"
  | "maintenance";
export type Modal = null | "help" | "language" | "access" | "idle" | "queue" | "pin";

export const HERO = "/app-illustrations/malawian-highland-landscape.png";
export const WELCOME = "/app-illustrations/welcoming-illustration.jpg";

export const tracks = playableTracks.map((track) => {
  const artist = catalogue.artists.find((item) => item.id === track.artistId);
  const genre = catalogue.genres.find((item) => item.id === track.genreIds[0]);
  const minutes = Math.floor(track.duration / 60);
  const seconds = Math.floor(track.duration % 60)
    .toString()
    .padStart(2, "0");

  return {
    id: track.id,
    artistId: track.artistId,
    title: track.title,
    artist: artist?.name ?? track.artistId,
    genre: genre?.name ?? "",
    album: track.album ?? "",
    duration: track.duration,
    filePath: track.filePath,
    coverArt: track.coverArt,
    color: genre?.color ?? "#147556",
    length: `${minutes}:${seconds}`,
  };
});

export const formatTime = (seconds: number) => {
  const safeSeconds = Number.isFinite(seconds) ? Math.floor(seconds) : 0;
  return `${Math.floor(safeSeconds / 60)}:${(safeSeconds % 60).toString().padStart(2, "0")}`;
};

export const cultureCards = [
  [
    "Kalimba",
    "instrument",
    "A thumb piano with bright metal keys. Its rippling notes carry melodies, stories and welcome.",
  ],
  [
    "Ngoma drums",
    "instrument",
    "The heartbeat of celebration. Different sizes speak to dancers and answer one another.",
  ],
  [
    "Gule Wamkulu",
    "dance",
    "A masked dance tradition of the Chewa people, recognised by UNESCO for its living heritage.",
  ],
  [
    "Malipenga",
    "dance",
    "A proud northern dance shaped by marching formations, song and powerful drum rhythms.",
  ],
  [
    "Languages & greetings",
    "words",
    "Malawi is richly multilingual. Chichewa is widely spoken alongside Chitumbuka and others.",
  ],
  [
    "A century in sound",
    "history",
    "From village ensembles to radio, gospel, reggae and digital production—music keeps evolving.",
  ],
];

