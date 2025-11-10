import BlogContent from '../../components/blog/BlogContent';
import { blogData } from './../../data/blogData';

export const metadata = {
    title: 'TSecond Blog | Insights on Edge AI, Edge Computing, and Industry Trends',
    description: 'Explore deep-dive articles, case studies and perspectives on cloud-native networking, security, and cutting-edge AI.',
};

export default function BlogPage() {
    return (
        <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)] transition-colors">
            <BlogContent data={blogData} />
        </main>
    );
}