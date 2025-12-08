import dynamic from "next/dynamic";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import PageLoader from "../../../components/global/PageLoder";
import { blogData } from "../../../data/blogData";

const BlogDetail = dynamic(
  () => import("../../../components/blog/BlogDetails"),
  { ssr: false }
);

const siteUrl = "https://tsecondtest.thedigitaldrift.in"; // change if different

function getPostBySlug(slug) {
  // Search in main lists (articles, topBlogs, recommendations)
  const sources = [
    blogData.blogmain,
    blogData.articles,
    blogData.topBlogs,
    blogData.recommendations,
  ].filter(Boolean);
  for (const arr of sources) {
    const found = arr.find((p) => p.slug === slug);
    if (found) return found;
  }
  return null;
}

function buildJsonLd(post) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteUrl}/blog/${post.slug}`,
    },
    headline: post.title,
    description: post.description,
    image: post.image
      ? `${siteUrl}${post.image}`
      : `${siteUrl}/blogOPT/blog-image.webp`,
    author: {
      "@type": "Person",
      name: post.author?.name || "TSecond",
    },
    publisher: {
      "@type": "Organization",
      name: "TSecond",
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/contact/tsecond-office-1.jpg`,
      },
    },
    datePublished: new Date(post.date).toISOString(),
    dateModified: post.content?.updatedAt
      ? new Date(post.content.updatedAt).toISOString()
      : new Date(post.date).toISOString(),
  };
}

/**
 * generateMetadata runs on the server and returns metadata object for the App Router.
 */
export async function generateMetadata({ params }) {
  const { slug } = params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Not found | TSecond",
      robots: { index: false, follow: false },
    };
  }

  const url = `${siteUrl}/blog/${post.slug}`;
  const ogImage = post.image
    ? `${siteUrl}${post.image}`
    : `${siteUrl}/blogOPT/blog-image.webp`;
  const description =
    post.description || (post.content?.introduction?.[0] || "").slice(0, 160);

  return {
    title: `${post.title} | TSecond`,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${post.title} | TSecond`,
      description,
      url,
      siteName: "TSecond",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
      locale: "en_US",
      type: "article",
      article: {
        publishedTime: new Date(post.date).toISOString(),
        modifiedTime: post.content?.updatedAt
          ? new Date(post.content.updatedAt).toISOString()
          : new Date(post.date).toISOString(),
        authors: [post.author?.name || "TSecond"],
        tags: post.tags || [],
      },
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | TSecond`,
      description,
      images: [ogImage],
    },
    robots: post.draft
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

export default function Page({ params }) {
  const { slug } = params;
  const post = getPostBySlug(slug);

  if (!post) {
    return notFound();
  }

  const jsonLd = buildJsonLd(post);

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)] transition-colors">
      {/* JSON-LD is server-rendered so search engines see it */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Suspense fallback={<PageLoader />}>
        {/* pass post as prop so client component can use it without refetching */}
        <BlogDetail post={post} />
      </Suspense>
    </main>
  );
}
