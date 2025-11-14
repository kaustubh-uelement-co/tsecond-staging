import dynamic from 'next/dynamic';
import { Suspense } from 'react';
import PageLoader from '../../components/global/PageLoder';
import { blogData } from './../../data/blogData';

const BlogContent = dynamic(() => import('../../components/blog/BlogContent'), { ssr: false });

export const metadata = {
    title: "Blog | Tsecond",
    description:
        "Insights on edge computing, NVMe storage, AI infrastructure and enterprise data strategy from TSecond.",
    alternates: {
        canonical: "https://tsecondtest.thedigitaldrift.in/blog",
    },
    openGraph: {
        title: "Blog | TSecond",
        description:
            "Insights on edge computing, NVMe storage, AI infrastructure and enterprise data strategy from TSecond.",
        url: "https://tsecondtest.thedigitaldrift.in/blog",
        siteName: "TSecond",
        images: [
            {
                url: "https://tsecondtest.thedigitaldrift.in/blogOPT/blog-image.webp", // default listing OG image
                width: 1200,
                height: 630,
                alt: "TSecond Blog",
            },
        ],
        locale: "en_US",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Blog | TSecond",
        description:
            "Insights on edge computing, NVMe storage, AI infrastructure and enterprise data strategy from TSecond.",
        images: ["https://tsecondtest.thedigitaldrift.in/blogOPT/blog-image.webp"],
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function BlogPage() {
    return (
        <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)] transition-colors">
            <Suspense fallback={<PageLoader />}>
                <BlogContent data={blogData} />
            </Suspense>
        </main>
    );
}