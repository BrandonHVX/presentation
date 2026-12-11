import Image from "next/image";
import Link from "next/link";
import { getRewrite, known, namedHandles, postMeta, postTitle, type Post, type ProfileRef } from "@/lib/study";
import { At, Caption, Inline } from "./Text";
import { CopyButton } from "./CopyButton";

export function Confirmed({ handle }: { handle: string }) {
  const k = known[handle];
  return (
    <>
      {k.verified ? "Verified badge" : "No verified badge"}, {k.followers} followers. <Inline text={k.basis} />
    </>
  );
}

function ProfileLine({ x }: { x: ProfileRef }) {
  return (
    <>
      <At handle={x.handle} />, {known[x.handle].name}. <Confirmed handle={x.handle} />
      {x.note && (
        <>
          {" "}
          <Inline text={x.note} />
        </>
      )}
    </>
  );
}

/** One post: the published caption beside its rewrite. `standalone` is the post's own page. */
export function PostArticle({ post, standalone = false }: { post: Post; standalone?: boolean }) {
  const r = getRewrite(post.n);
  const title = postTitle(post.n);
  const Title = standalone ? "h1" : "h3";
  const Sub = standalone ? "h2" : "h4";
  const hasNotes =
    r.before_posting?.length || r.profiles?.length || r.tags?.length || r.optional || r.first_comment || r.alt_text;

  return (
    <article className="post" id={`post-${post.n}`}>
      <header className="post-head">
        <Title className="post-title">
          <span className="num">{post.n}</span>{" "}
          {standalone ? title : <Link href={`/posts/${post.n}`}>{title}</Link>}
        </Title>
        <p className="post-meta">
          {postMeta(post)} <a href={post.url}>See it on Instagram</a>
        </p>
      </header>
      <a className="thumb" href={post.url}>
        <Image
          src={`/${post.thumb}`}
          alt={`Cover image of post ${post.n} on his grid. Opens the post on Instagram.`}
          width={396}
          height={523}
          sizes="(max-width: 48rem) 5.5rem, 11rem"
          priority={standalone}
        />
      </a>
      <div className="post-main">
        <div className="pair">
          <section className="col published" aria-label="Caption as published">
            <Sub className="sub">As published</Sub>
            <div className="caption">
              <Caption text={post.caption} />
            </div>
          </section>
          <section className="col rewritten" aria-label="Proposed rewrite">
            <div className="col-head">
              <Sub className="sub">Rewrite</Sub>
              <CopyButton text={r.rewrite} />
            </div>
            <div className="caption">
              <Caption text={r.rewrite} cta={r.cta} handles={namedHandles(post.n)} />
            </div>
          </section>
        </div>
        <div className="changed">
          <Sub className="sub">What changed</Sub>
          <p>
            <Inline text={r.what_changed} />
          </p>
        </div>
        {hasNotes ? (
          <div className="notes">
            {r.before_posting?.length ? (
              <div className="note">
                <Sub className="sub">Check before posting</Sub>
                <ul>
                  {r.before_posting.map((x) => (
                    <li key={x}>
                      <Inline text={x} />
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {r.profiles?.length ? (
              <div className="note">
                <Sub className="sub">Instagram profiles</Sub>
                <ul>
                  {r.profiles.map((x) => (
                    <li key={x.handle}>
                      <ProfileLine x={x} />
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {r.tags?.length ? (
              <div className="note">
                <Sub className="sub">Tag in the post</Sub>
                <ul>
                  {r.tags.map((x) => (
                    <li key={x}>
                      <Inline text={x} />
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {r.optional ? (
              <div className="note">
                <Sub className="sub">Optional {r.optional.kind} prompt</Sub>
                <p className="caption-like">{r.optional.text}</p>
                <p>
                  <Inline text={r.optional.when} />
                </p>
              </div>
            ) : null}
            {r.first_comment ? (
              <div className="note">
                <Sub className="sub">A first comment to start the thread</Sub>
                <p className="caption-like">{r.first_comment}</p>
              </div>
            ) : null}
            {r.alt_text ? (
              <div className="note">
                <Sub className="sub">Alt text for the graphic</Sub>
                <p>{r.alt_text}</p>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}
