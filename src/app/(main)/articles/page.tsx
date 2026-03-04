'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { ArticleList } from '@/components/article/ArticleList';
import { Skeleton } from '@/components/ui/skeleton';

function ArticlesContent() {
  const searchParams = useSearchParams();
  const categoryId = searchParams.get('category') ? Number(searchParams.get('category')) : undefined;
  const keyword = searchParams.get('q') || undefined;

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold mb-8">文章列表</h1>
      <ArticleList categoryId={categoryId} keyword={keyword} />
    </div>
  );
}

export default function ArticlesPage() {
  return (
    <Suspense fallback={
      <div className="container py-8">
        <Skeleton className="h-10 w-48 mb-8" />
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className="h-32 w-full" />
          ))}
        </div>
      </div>
    }>
      <ArticlesContent />
    </Suspense>
  );
}
