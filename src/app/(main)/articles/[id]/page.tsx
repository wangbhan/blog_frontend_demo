'use client';

import { use } from 'react';
import { useQuery } from '@tanstack/react-query';
import Image from 'next/image';
import Link from 'next/link';
import { articleApi } from '@/lib/api';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Eye, Heart, Calendar, ArrowLeft, Edit } from 'lucide-react';
import { useUserStore } from '@/store/userStore';
import { CommentSection } from '@/components/comment/CommentSection';
import { MarkdownRenderer } from '@/components/markdown/MarkdownRenderer';

export default function ArticleDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const articleId = Number(id);
  const { user, isAuthenticated } = useUserStore();

  const { data: article, isLoading, error } = useQuery({
    queryKey: ['article', articleId],
    queryFn: () => articleApi.getDetail(articleId),
  });

  if (isLoading) {
    return (
      <div className="container py-8 max-w-4xl">
        <Skeleton className="h-8 w-3/4 mb-4" />
        <Skeleton className="h-4 w-1/2 mb-8" />
        <Skeleton className="h-64 w-full mb-8" />
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-3/4" />
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="container py-8 text-center">
        <p className="text-muted-foreground">文章不存在或加载失败</p>
        <Link href="/articles">
          <Button className="mt-4">返回文章列表</Button>
        </Link>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const isAuthor = user?.id === article.author_id;

  return (
    <article className="container py-8 max-w-4xl">
      {/* 返回按钮 */}
      <Link href="/articles" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="h-4 w-4 mr-1" />
        返回文章列表
      </Link>

      {/* 文章头部 */}
      <header className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">{article.title}</h1>

        {/* 作者信息 */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <Link href={`/user/${article.author.id}`} className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src={article.author.avatar || undefined} />
              <AvatarFallback>{article.author.username[0]}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium">{article.author.username}</p>
              <p className="text-sm text-muted-foreground">
                <Calendar className="inline h-3 w-3 mr-1" />
                {formatDate(article.created_at)}
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-sm text-muted-foreground">
              <Eye className="h-4 w-4" />
              {article.view_count}
            </span>
            <span className="flex items-center gap-1 text-sm text-muted-foreground">
              <Heart className="h-4 w-4" />
              {article.like_count}
            </span>
            {isAuthor && (
              <Link href={`/edit/${article.id}`}>
                <Button variant="outline" size="sm">
                  <Edit className="h-4 w-4 mr-1" />
                  编辑
                </Button>
              </Link>
            )}
          </div>
        </div>

        {/* 分类和标签 */}
        <div className="flex items-center gap-2 mt-4 flex-wrap">
          {article.category && (
            <Badge variant="secondary">{article.category.name}</Badge>
          )}
          {article.tags.map((tag) => (
            <Badge key={tag.id} variant="outline">
              #{tag.name}
            </Badge>
          ))}
        </div>
      </header>

      {/* 封面图 */}
      {article.cover_image && (
        <div className="relative w-full h-64 md:h-96 mb-8 rounded-lg overflow-hidden">
          <Image
            src={article.cover_image}
            alt={article.title}
            fill
            className="object-cover"
          />
        </div>
      )}

      {/* 文章内容 */}
      <div className="prose prose-neutral dark:prose-invert max-w-none mb-12">
        <MarkdownRenderer content={article.content} />
      </div>

      {/* 点赞按钮 */}
      <div className="flex justify-center mb-12">
        <Button
          variant="outline"
          size="lg"
          onClick={() => articleApi.like(articleId)}
        >
          <Heart className="h-5 w-5 mr-2" />
          点赞 ({article.like_count})
        </Button>
      </div>

      {/* 评论区 */}
      <CommentSection articleId={articleId} comments={article.comments} />
    </article>
  );
}
