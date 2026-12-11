import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, posts, postTitle, study } from "@/lib/study";
import { PostArticle } from "@/components/PostArticle";
import { DraftNote } from "@/components/DraftNote";

export function generateStaticParams() {
  return posts.map((p) => ({ n: String(p.n) }));
}

export async function generateMetadata({ params }: PageProps<"/posts/[n]">): Promise<Metadata> {
  const { n } = await params;
  return getPost(Number(n)) ? { title: `Post ${n}: ${postTitle(Number(n))}` } : {};
}

export default async function PostPage({ params }: PageProps<"/posts/[n]">) {
  const { n } = await params;
  const post = getPost(Number(n));
  if (!post) notFound();
  const prev = getPost(post.n - 1);
  const next = getPost(post.n + 1);

  return (
    <>
      <header className="topbar">
        <div className="wrap">
          <Link href="/case-study">{study.title}</Link>
        </div>
      </header>
      <main className="wrap single">
        <PostArticle post={post} standalone />
        <nav className="pager" aria-label="Other posts">
          {prev ? (
            <Link href={`/posts/${prev.n}`}>
              ← {prev.n} {postTitle(prev.n)}
            </Link>
          ) : (
            <span />
          )}
          <Link href={`/case-study#post-${post.n}`}>All 20 posts</Link>
          {next ? (
            <Link href={`/posts/${next.n}`}>
              {next.n} {postTitle(next.n)} →
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </main>
      <DraftNote text={study.draft_note} />
    </>
  );
}
