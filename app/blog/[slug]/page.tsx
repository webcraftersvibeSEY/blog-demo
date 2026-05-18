import Link from "next/link";
import { getAllPosts, getPost } from "@/lib/posts";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const posts = getAllPosts();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  let post;
  try {
    post = await getPost(slug);
  } catch {
    notFound();
  }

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

      <main className="max-w-2xl mx-auto px-6 py-16">
        {/* Back */}
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm text-zinc-400 hover:text-zinc-700 mb-10 transition-colors"
        >
          ← All articles
        </Link>

        {/* Meta */}
        <div className="flex items-center gap-3 text-sm text-zinc-400 mb-4">
          <span>{post.author}</span>
          <span>·</span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
        </div>

        {/* Title */}
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 mb-4 leading-tight">
          {post.title}
        </h1>

        {/* Excerpt */}
        <p className="text-xl text-zinc-500 mb-10 leading-relaxed border-b border-zinc-100 pb-10">
          {post.excerpt}
        </p>

        {/* Body */}
        <div
          className="prose prose-zinc max-w-none prose-headings:font-semibold prose-a:text-blue-600"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />

        {/* Edit hint */}
        <div className="mt-16 pt-8 border-t border-zinc-100">
          <a
            href="/admin"
            className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-blue-600 transition-colors"
          >
            ✏️ Edit this post in the admin panel
          </a>
        </div>
      </main>

      <footer className="border-t border-zinc-200 py-8">
        <div className="max-w-4xl mx-auto px-6 text-sm text-zinc-400 flex justify-between items-center">
          <span>© 2026 The Blog</span>
          <a href="/admin" className="text-blue-600 hover:underline">Edit this site ✏️</a>
        </div>
      </footer>
    </div>
  );
}
