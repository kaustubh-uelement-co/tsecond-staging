import dynamic from "next/dynamic";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import PageLoader from "../../../components/global/PageLoder";
import { blogData } from "../../../data/blogData";
import BlogDetail from "@components/blog/BlogDetails";

const siteUrl = "https://tsecond.ai";

function getPostBySlug(slug) {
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
      name: post.author?.name || "Tsecond",
    },
    publisher: {
      "@type": "Organization",
      name: "Tsecond",
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/contact/tsecond-office-1.webp`,
      },
    },
    datePublished: new Date(post.date).toISOString(),
    dateModified: post.content?.updatedAt
      ? new Date(post.content.updatedAt).toISOString()
      : new Date(post.date).toISOString(),
  };
}

export async function generateMetadata({ params }) {
  const { slug } = params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Not found | Tsecond",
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
    title: `${post.title} | Tsecond`,
    description,
    keywords: post.keywords || (post.tags ? post.tags.join(", ") : undefined),
    alternates: { canonical: url },
    openGraph: {
      title: `${post.title} | Tsecond`,
      description,
      url,
      siteName: "Tsecond",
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
        authors: [post.author?.name || "Tsecond"],
        tags: post.tags || [],
      },
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | Tsecond`,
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Suspense fallback={<PageLoader />}>
        <BlogDetail post={post} />
      </Suspense>
    </main>
  );
}
