import postsData from "@/data/posts.json";
import studyData from "@/data/study.json";
import rewritesData from "@/data/rewrites.json";
import profilesData from "@/data/referenced_profiles.json";

export type AskKind = "comment" | "share";
export type Cta = { kind: AskKind; text: string };
export type ProfileRef = { handle: string; in_caption: boolean; note?: string };
export type KnownProfile = { name: string; verified: boolean; followers: string; basis: string };

export type Post = {
  n: number;
  date: string;
  format: string;
  voice: string;
  likes: number;
  comments: number;
  shares: number | null;
  caption: string;
  url: string;
  thumb: string;
  thumb_small: string;
};

export type Rewrite = {
  n: number;
  rewrite: string;
  cta: Cta[];
  what_changed: string;
  only?: string;
  before_posting?: string[];
  tags?: string[];
  first_comment?: string;
  alt_text?: string;
  optional?: { kind: string; text: string; when: string };
  profiles?: ProfileRef[];
};

export const study = studyData;
export const posts = postsData.posts as Post[];
export const known = profilesData.profiles as Record<string, KnownProfile>;

const rewrites = new Map((rewritesData as Rewrite[]).map((r) => [r.n, r]));

// The same checks the original report build ran: fail the build, not the page.
for (const p of posts) {
  const r = rewrites.get(p.n);
  if (!r) throw new Error(`rewrites.json is missing post ${p.n}`);
  if (!r.cta?.length) throw new Error(`post ${p.n}: rewrite has no call to action`);
  for (const c of r.cta) {
    if (r.rewrite.split(c.text).length !== 2)
      throw new Error(`post ${p.n}: call to action not found exactly once in its caption: ${c.text}`);
  }
  for (const x of r.profiles ?? []) {
    if (!known[x.handle]) throw new Error(`post ${p.n}: @${x.handle} has no record in referenced_profiles.json`);
    if (x.in_caption !== r.rewrite.includes(`@${x.handle}`))
      throw new Error(`post ${p.n}: @${x.handle} and its caption disagree`);
  }
}

export function getPost(n: number) {
  return posts.find((p) => p.n === n);
}

export function getRewrite(n: number) {
  return rewrites.get(n)!;
}

export function postTitle(n: number) {
  return (study.post_titles as Record<string, string>)[String(n)];
}

/** The handles written into the caption of rewrite n. */
export function namedHandles(n: number) {
  return (getRewrite(n).profiles ?? []).filter((x) => x.in_caption).map((x) => x.handle);
}

export function asks(n: number, kind: AskKind) {
  return getRewrite(n)
    .cta.filter((c) => c.kind === kind)
    .map((c) => c.text)
    .join(" ");
}

/** A call to action lifted out of its sentence: drop the joining word and close the sentence. */
export function cleanAsk(text: string) {
  let t = text.trim();
  for (const lead of ["and ", "then ", "And ", "Then "]) {
    if (t.startsWith(lead)) {
      t = t.slice(lead.length);
      break;
    }
  }
  t = t[0].toUpperCase() + t.slice(1);
  return t.endsWith(",") ? t.slice(0, -1) + "." : t;
}

export function tally() {
  const has = (n: number, k: AskKind) => asks(n, k) !== "";
  const groups: [number, string][] = [
    [posts.filter((p) => has(p.n, "comment") && has(p.n, "share")).length, "a comment and a share"],
    [posts.filter((p) => has(p.n, "comment") && !has(p.n, "share")).length, "a comment only"],
    [posts.filter((p) => has(p.n, "share") && !has(p.n, "comment")).length, "a share only"],
  ];
  const parts = groups.filter(([n]) => n).map(([n, label]) => `${n} ask${n === 1 ? "s" : ""} for ${label}`);
  const last = parts.pop();
  return `Of the ${posts.length} rewrites, ${parts.join(", ")}${parts.length ? " and " : ""}${last}.`;
}

export function profileUrl(handle: string) {
  return `https://www.instagram.com/${handle}/`;
}

export function longDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", timeZone: "UTC" });
}

function plural(v: number, word: string) {
  return `${v.toLocaleString("en-US")} ${word}${v === 1 ? "" : "s"}`;
}

export function postMeta(p: Post) {
  const who = p.voice === "office" ? "published by his county office account" : "posted from his own account";
  const counts = [plural(p.likes, "like"), plural(p.comments, "comment")];
  if (p.shares !== null) counts.push(plural(p.shares, "share"));
  return `${p.format === "reel" ? "Reel" : "Graphic"}, ${longDate(p.date)}, ${who}. ${counts.join(", ")}.`;
}
