'use client';

import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { blogData } from '../../data/blogData';

export default function BlogDetail() {
  const params = useParams();
  const slug = params.slug;

  // Find blog by slug
  const allBlogs = [
    ...blogData.articles,
    ...blogData.topBlogs,
    ...blogData.recommendations,
  ];
  const blog = allBlogs.find((b) => b.slug === slug);

  if (!blog) {
    return (
      <div className="container-padding section-block-padding text-center">
        <h1 className="title">Blog not found</h1>
        <Link href="/blog" className="text-purple-600 hover:text-purple-700 mt-4 inline-block">
          Back to Blogs
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)] transition-colors">
     
      <section className="container-padding pt-8 pb-4">
        <Link href="/blog" className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-700">
          ← Back to Blogs
        </Link>
      </section>

      
      <section className="container-padding section-block-padding">
        <div className="mx-auto">
          
          <div className="flex gap-2 mb-4 flex-wrap">
            {blog.tags?.map((tag, idx) => (
              <span key={idx} className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-sm font-medium rounded-full">
                {tag}
              </span>
            ))}
          </div>

          
          <h1 className="title text-3xl md:text-5xl mb-6">{blog.title}</h1>

          {/* Meta Info */}
          <div className="flex items-center gap-4 mb-8 text-[var(--muted)]">
            <div className="flex items-center gap-2">
              <div className="relative w-10 h-10 rounded-full overflow-hidden bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-white font-bold">
                {blog.author?.avatar ? (
                  <Image src={blog.author.avatar} alt={blog.author.name} fill className="object-cover" />
                ) : (
                  blog.author?.name?.charAt(0) || 'T'
                )}
              </div>
              <div>
                <p className="text-[var(--foreground)] font-medium">{blog.author?.name}</p>
                <p className="text-sm">{blog.date}</p>
              </div>
            </div>
            <span className="flex items-center gap-1">🕐 {blog.readTime}</span>
          </div>

          {/* Featured Image */}
          {blog.image && (
            <div className="relative w-full aspect-video md:aspect-[16/9] rounded-lg overflow-hidden mb-8">
              <Image src={blog.image} alt={blog.title} fill className="object-cover" />
            </div>
          )}

          {/* Description */}
          <div className="bg-[var(--card)] rounded-lg border border-[var(--ebeb-gray)] p-6 md:p-8">
            <p className="desc text-[var(--muted)] leading-relaxed">{blog.description}</p>
          </div>
        </div>
      </section>
    </main>
  );
}
