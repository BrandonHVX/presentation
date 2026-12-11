import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { videoPage, videos, type Video } from "@/lib/videos";
import { Inline } from "@/components/Text";
import { DraftNote } from "@/components/DraftNote";

export const metadata: Metadata = { title: { absolute: videoPage.title }, description: videoPage.lede };

function Player({ v }: { v: Video }) {
  if (v.src)
    return (
      <video controls playsInline preload="none" poster={v.poster} width={v.width} height={v.height}>
        <source src={v.src} />
      </video>
    );
  return (
    <a href={v.url}>
      <Image src={v.poster} alt={`Cover frame of ${v.title}. Opens the video.`} width={v.width} height={v.height} sizes="(max-width: 48rem) 100vw, 20rem" />
    </a>
  );
}

export default function VideosPage() {
  if (!videos.length) notFound();
  return (
    <>
      <main>
        <section className="block" id="videos">
          <div className="wrap">
            <header className="page-heading">
              <p className="home-kicker">Past work</p>
              <h2 className="section-title">Video Highlights</h2>
              <p className="page-summary">{videoPage.headline.join(" ")}</p>
              <p className="page-summary">{videoPage.lede}</p>
            </header>
            <h3 className="glance-head">Five videos, and the version to make for him</h3>
            <div className="prose">
              {(videoPage.intro as string[]).map((x) => (
                <p key={x}>
                  <Inline text={x} />
                </p>
              ))}
            </div>
            {videos.length > 1 && (
              <nav className="jump" aria-label="Jump to a video">
                {videos.map((v, i) => (
                  <a href={`#${v.slug}`} key={v.slug}>
                    <Image src={v.poster} alt="" width={v.width} height={v.height} sizes="(max-width: 40rem) 20vw, 7rem" />
                    <span className="num">{i + 1}</span>
                    <span className="sr">: {v.title}</span>
                  </a>
                ))}
              </nav>
            )}
            {videos.map((v, i) => (
              <article className={`post video${v.width > v.height ? " wide" : ""}`} id={v.slug} key={v.slug}>
                <header className="post-head">
                  <h3 className="post-title">
                    <span className="num">{i + 1}</span> {v.title}
                  </h3>
                  <p className="post-meta">
                    {v.meta}
                    {v.url && (
                      <>
                        {" "}
                        <a href={v.url}>Watch it where it was published</a>
                      </>
                    )}
                  </p>
                </header>
                <div className="thumb">
                  <Player v={v} />
                </div>
                <div className="post-main">
                  <div className="changed">
                    <h4 className="sub">What it is</h4>
                    <p>
                      <Inline text={v.what_it_is} />
                    </p>
                  </div>
                  <h4 className="sub helps-head">How it can help Oliver Gilbert</h4>
                  <ol className="rules">
                    {v.helps.map((h) => (
                      <li key={h.point}>
                        <p className="rule">
                          <Inline text={h.point} />
                        </p>
                        <p className="why">
                          <Inline text={h.why} />
                        </p>
                      </li>
                    ))}
                  </ol>
                  {v.for_district_24 && (
                    <div className="col rewritten for-district">
                      <h4 className="sub">The similar video to make for Oliver Gilbert</h4>
                      <p>
                        <Inline text={v.for_district_24} />
                      </p>
                    </div>
                  )}
                  {(v.make?.length || v.check?.length) && (
                    <div className="notes">
                      {v.make?.length ? (
                        <div className="note">
                          <h4 className="sub">How to make it</h4>
                          <ul>
                            {v.make.map((x) => (
                              <li key={x}>
                                <Inline text={x} />
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                      {v.check?.length ? (
                        <div className="note">
                          <h4 className="sub">Check before making</h4>
                          <ul>
                            {v.check.map((x) => (
                              <li key={x}>
                                <Inline text={x} />
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <DraftNote text={videoPage.draft_note} />
    </>
  );
}
