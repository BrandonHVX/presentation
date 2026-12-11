import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <section className="block home-intro">
        <div className="wrap">
          <p className="home-kicker">Brandon Gines · Public service and community work</p>
          <h2 className="section-title">Ideas and experience to help serve District 24</h2>
          <p className="home-lede">
            I created this site to share ideas and examples from my local-government work that could help Congressman
            Oliver Gilbert&apos;s office connect with and serve residents of Florida&apos;s 24th Congressional District.
          </p>
          <div className="portfolio-heading">
            <h3 className="glance-head">Explore the work</h3>
            <p>Two examples of how I can contribute to public communication and community engagement.</p>
          </div>
          <nav className="portfolio-links" aria-label="Explore the work">
            <Link href="/case-study">
              <span className="portfolio-thumb case-study-thumb">
                <Image
                  src="/thumbs/01.jpg"
                  alt=""
                  fill
                  sizes="(max-width: 48rem) 100vw, 50vw"
                />
              </span>
              <span className="portfolio-type">Caption study</span>
              <strong>A Look at the Last 20 Posts: Observations and Ideas</strong>
              <span>A study of 20 Instagram posts, with proposed caption rewrites and recommendations.</span>
              <span className="portfolio-action">Read the case study <span aria-hidden="true">→</span></span>
            </Link>
            <Link href="/videos">
              <span className="portfolio-thumb">
                <Image
                  src="/videos/safe-streets.jpg"
                  alt=""
                  fill
                  sizes="(max-width: 48rem) 100vw, 50vw"
                />
              </span>
              <span className="portfolio-type">Past work</span>
              <strong>Video Highlights</strong>
              <span>Examples of past videos and ideas for adapting them to serve the district.</span>
              <span className="portfolio-action">Explore the videos <span aria-hidden="true">→</span></span>
            </Link>
          </nav>
          <div className="prose home-note">
            <p>
              The caption rewrites are ideas for discussion; they were not written or approved by Congressman Gilbert
              or his office, and have not been posted.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
