import dynamic from 'next/dynamic';
import { Suspense } from 'react';
import PageLoader from '../../components/global/PageLoder';
import { blogData } from './../../data/blogData';

const BlogContent = dynamic(() => import('../../components/blog/BlogContent'), { ssr: false });

export const metadata = {
    title: 'TSecond Blog | Insights on Edge AI, Edge Computing, and Industry Trends',
    description: 'Explore deep-dive articles, case studies and perspectives on cloud-native networking, security, and cutting-edge AI.',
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