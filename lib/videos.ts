import data from "@/data/videos.json";

export type Help = { point: string; why: string };

export type Video = {
  slug: string;
  title: string;
  /** One line under the title: who it was made for, when, how long. */
  meta: string;
  /** A file in public/videos, e.g. "/videos/turkey-drive.mp4". */
  src?: string;
  /** Where it is published, if it is shown by link instead of a file. */
  url?: string;
  poster: string;
  width: number;
  height: number;
  what_it_is: string;
  helps: Help[];
  for_district_24?: string;
  make?: string[];
  check?: string[];
};

export const videoPage = data;
export const videos = data.videos as Video[];

for (const v of videos) {
  if (!v.src && !v.url) throw new Error(`video ${v.slug}: needs a src or a url`);
  if (!v.helps?.length) throw new Error(`video ${v.slug}: says nothing about how it helps`);
}
