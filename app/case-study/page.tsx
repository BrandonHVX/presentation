import Image from "next/image";
import { asks, cleanAsk, getRewrite, known, namedHandles, posts, postTitle, study, tally } from "@/lib/study";
import { At, Inline, WithHandles } from "@/components/Text";
import { Confirmed, PostArticle } from "@/components/PostArticle";
import { DraftNote } from "@/components/DraftNote";

function PostCell({ n }: { n: number }) {
  return (
    <th scope="row">
      <a href={`#post-${n}`}>
        <span className="num">{n}</span> {postTitle(n)}
      </a>
    </th>
  );
}

function AskCell({ n, kind, label }: { n: number; kind: "comment" | "share"; label: string }) {
  const text = asks(n, kind);
  if (!text)
    return (
      <td className="empty">
        <span className="none">{getRewrite(n).only ?? "None"}</span>
      </td>
    );
  return (
    <td data-label={label}>
      <WithHandles text={cleanAsk(text)} handles={namedHandles(n)} />
    </td>
  );
}

export default function CaseStudy() {
  return (
    <>
      <main>
        <section className="block" id="rewrites">
          <div className="wrap">
            <header className="page-heading">
              <p className="home-kicker">Caption Case Study</p>
              <h2 className="section-title">A Look at the Last 20 Posts: Observations and Ideas</h2>
            </header>
            <h2 className="section-title">The 20 posts, rewritten</h2>
            <div className="prose">
              {study.rewrites_intro.map((x) => (
                <p key={x}>
                  <Inline text={x} />
                </p>
              ))}
              <p>{tally()}</p>
            </div>
            <nav className="jump" aria-label="Jump to a post">
              {posts.map((p) => (
                <a href={`#post-${p.n}`} key={p.n}>
                  <Image src={`/${p.thumb_small}`} alt="" width={200} height={264} sizes="(max-width: 40rem) 20vw, 7rem" />
                  <span className="num">{p.n}</span>
                  <span className="sr">: {postTitle(p.n)}</span>
                </a>
              ))}
            </nav>
            <p className="key">
              His last 20 posts as they sit on his profile grid, newest first. Choose one to jump to its rewrite.
            </p>

            <h3 className="glance-head" id="asks">
              What each rewrite asks the reader to do
            </h3>
            <table className="glance">
              <thead>
                <tr>
                  <th scope="col">Post</th>
                  <th scope="col">Asks for a comment</th>
                  <th scope="col">Asks for a share</th>
                </tr>
              </thead>
              <tbody>
                {posts.map((p) => (
                  <tr key={p.n}>
                    <PostCell n={p.n} />
                    <AskCell n={p.n} kind="comment" label="Comment" />
                    <AskCell n={p.n} kind="share" label="Share" />
                  </tr>
                ))}
              </tbody>
            </table>

            <h3 className="glance-head" id="profiles">
              Instagram profiles written into the rewrites
            </h3>
            <div className="prose">
              {study.profiles_intro.map((x) => (
                <p key={x}>
                  <Inline text={x} />
                </p>
              ))}
            </div>
            <table className="glance who">
              <thead>
                <tr>
                  <th scope="col">Post</th>
                  <th scope="col">Profile</th>
                  <th scope="col">How it was confirmed</th>
                </tr>
              </thead>
              <tbody>
                {posts.flatMap((p) =>
                  (getRewrite(p.n).profiles ?? []).map((x) => (
                    <tr key={`${p.n}-${x.handle}`}>
                      <PostCell n={p.n} />
                      <td>
                        <At handle={x.handle} />
                        <br />
                        {known[x.handle].name}
                        {!x.in_caption && (
                          <>
                            <br />
                            <span className="none">Not in the caption</span>
                          </>
                        )}
                      </td>
                      <td>
                        <Confirmed handle={x.handle} />
                        {x.note && (
                          <>
                            {" "}
                            <Inline text={x.note} />
                          </>
                        )}
                      </td>
                    </tr>
                  )),
                )}
              </tbody>
            </table>

            <p className="key">
              <span className="seen-demo">Bold text</span> is roughly what a follower sees in the feed: the first line,
              up to about 125 characters (Instagram publishes no exact number). Everything after the{" "}
              <span className="caption">
                <span className="cut" />
              </span>{" "}
              marker stays hidden until they tap.
            </p>
            <p className="key">
              In each rewrite the call to action is highlighted and labeled:{" "}
              <span className="caption">
                <mark className="ask comment" data-ask="Comment">
                  the line that asks for a comment
                </mark>
              </span>{" "}
              and{" "}
              <span className="caption">
                <mark className="ask share" data-ask="Share">
                  the line that asks for a share
                </mark>
              </span>
              .
            </p>
            <p className="key">
              A handle in blue, such as{" "}
              <span className="caption">
                <At handle="fema" />
              </span>
              , is an Instagram profile written into the caption. It opens that profile.
            </p>

            {posts.map((p) => (
              <PostArticle post={p} key={p.n} />
            ))}
          </div>
        </section>

        <section className="block" id="rules">
          <div className="wrap">
            <h2 className="section-title">The rules behind the rewrites</h2>
            <ol className="rules">
              {study.rules.map((r) => (
                <li key={r.rule}>
                  <p className="rule">
                    <Inline text={r.rule} />
                  </p>
                  <p className="why">
                    <Inline text={r.why} />
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="block" id="sources">
          <div className="wrap">
            <h2 className="section-title">Sources</h2>
            <ul className="sources">
              {study.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url}>{s.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <DraftNote text={study.draft_note} />
    </>
  );
}
