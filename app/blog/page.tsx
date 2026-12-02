import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/Nav";
import PageShell from "@/components/PageShell";
import { Container } from "@/components/ui";
import PostCard from "@/blog/components/PostCard";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog | ZPD Learning",
  description:
    "Notes for parents on schoolwork, tutors, and how a term of tutoring is meant to go.",
  openGraph: {
    title: "ZPD Learning Blog",
    description:
      "Practical notes for parents — not homework hype, not education jargon.",
    type: "website",
  },
};

const BlogPage = () => {
  const posts = getAllPosts();

  return (
    <PageShell>
      <Nav />
      <div className="px-6 pt-16 pb-12">
        <Container size="md">
          <header className="text-center mb-12 max-w-2xl mx-auto">
            <h1
              className="text-4xl sm:text-5xl font-semibold text-gray-900 dark:text-white mb-4 leading-tight"
              style={{ letterSpacing: "0.02em" }}
            >
              Blog
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              Notes for parents on schoolwork, tutors, and how a term of
              tutoring is meant to go.
            </p>
          </header>

          <div className="space-y-6">
            {posts.map((post) => (
              <PostCard key={post.slug} pinned={post.pinned} post={post} />
            ))}
          </div>

          <p className="text-center mt-12">
            <Link
              className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 text-sm"
              href="/"
            >
              ← Back to home
            </Link>
          </p>
        </Container>
      </div>
    </PageShell>
  );
};

export default BlogPage;
