'use client';

import { useQuery } from '@tanstack/react-query';
import { articleApi } from '@/lib/api';
import { ArticleCard } from './ArticleCard';
import { Skeleton } from '@/components/ui/skeleton';

interface ArticleListProps {
  categoryId?: number;
  tagId?: number;
  keyword?: string;
}

export function ArticleList({ categoryId, tagId, keyword }: ArticleListProps) {
  const { data, isLoading, error } = useQuery({
    queryKey: ['articles', { categoryId, tagId, keyword }],
    queryFn: () =>
      articleApi.getList({
        page: 1,
        size: 20,
        category_id: categoryId,
        tag_id: tagId,
        keyword,
      }),
  });

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="p-4 border rounded-lg">
            <Skeleton className="h-6 w-3/4 mb-2" />
            <Skeleton className="h-4 w-full mb-2" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-10 text-muted-foreground">
        加载失败，请刷新页面重试
      </div>
    );
  }

  if (!data?.items?.length) {
    return (
      <div className="text-center py-10 text-muted-foreground">
        暂无文章
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {data.items.map((article) => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  );
}
