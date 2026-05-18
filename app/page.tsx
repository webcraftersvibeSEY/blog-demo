import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export const metadata = {
  title: "The Blog — Insight & Ideas",
  description: "Thoughtful articles on business, technology, and modern life.",
};

export default function Home() {
  const posts = getAllPosts();

  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <header className="border-b border-zinc-200">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold tracking-tight text-zinc-900">
            The Blog
          </Link>
          <nav className="flex gap-6 text-sm text-zinc-600">
            <Link href="/" className="hover:text-zinc-900 transition-colors">Home</Link>
            <a href="/admin" className="hover:text-zinc-900 transition-colors">Admin ✏️</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-zinc-50 border-b border-zinc-200 py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-5xl font-bold tracking-tight text-zinc-900 mb-4">
            Your Source for<br />Insight &amp; Ideas
          </h1>
          <p className="text-xl text-zinc-600 max-w-xl">
            We publish thoughtful articles on business, technology, and modern life.
            Join thousands of readers who start their week with us.
          </p>
        </div>
      </section>

      {/* Post list */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-zinc-400 mb-8">
          Latest Articles
        </h2>
        <div className="divide-y divide-zinc-100">
          {posts.map((post) => (
            <article key={post.slug} className="py-8 group">
              <Link href={`/blog/${post.slug}`} className="block">
                <div className="flex items-center gap-3 text-sm text-zinc-400 mb-2">
                  <span>{post.author}</span>
                  <span>·</span>
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                </div>
                <h3 className="text-2xl font-semibold text-zinc-900 group-hover:text-blue-600 transition-colors mb-2">
                  {post.title}
                </h3>
                <p className="text-zinc-500 leading-relaxed">{post.excerpt}</p>
                <span className="inline-block mt-3 text-sm font-medium text-blue-600 group-hover:underline">
                  Read article →
                </span>
              </Link>
            </article>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200 py-8 mt-8">
        <div className="max-w-4xl mx-auto px-6 text-sm text-zinc-400 flex justify-between items-center">
          <span>© 2026 The Blog</span>
          <a href="/admin" className="text-blue-600 hover:underline">
            Edit this site ✏️
          </a>
        </div>
      </footer>
    </div>
  );
}
