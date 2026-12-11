import { Fragment } from "react";
import Link from "next/link";
import { study } from "@/lib/study";

export function SiteHero() {
  return (
    <header className="hero">
      <div className="wrap">
        <p className="draft">{study.draft_note}</p>
        <h1>
          {study.headline.map((line, i) => (
            <Fragment key={line}>
              {i > 0 && <br />}
              {line}
            </Fragment>
          ))}
        </h1>
        <div className="bar" aria-hidden="true" />
        <p className="lede">{study.lede}</p>
        <p className="period">{study.period}</p>
        <nav className="go" aria-label="Main navigation">
          <Link href="/">Home</Link>
          <Link className="quiet" href="/case-study">
            Caption Case Study
          </Link>
          <Link className="quiet" href="/videos">
            Video Highlights
          </Link>
        </nav>
      </div>
    </header>
  );
}
