import dynamic from 'next/dynamic';
import { Suspense } from 'react';
import PageLoader from '../../../components/global/PageLoder';

const BlogDetail = dynamic(() => import('../../../components/blog/BlogDetails'), { ssr: false });

export const metadata = {
  title: 'Blog Details | TSecond',
  description: 'Read detailed blog articles about cloud-native networking, security, and cutting-edge AI.',
};

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <BlogDetail />
    </Suspense>
  );
}
