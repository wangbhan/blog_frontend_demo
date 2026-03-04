'use client';

import { use } from 'react';
import { useQuery } from '@tanstack/react-query';
import { userApi } from '@/lib/api';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArticleCard } from '@/components/article/ArticleCard';
import { Skeleton } from '@/components/ui/skeleton';
import { Calendar } from 'lucide-react';

export default function UserProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const userId = Number(id);

  const { data: user, isLoading: userLoading } = useQuery({
    queryKey: ['user', userId],
    queryFn: () => userApi.getById(userId),
  });

  const { data: articles, isLoading: articlesLoading } = useQuery({
    queryKey: ['userArticles', userId],
    queryFn: () => userApi.getArticles(userId, { page: 1, size: 10 }),
    enabled: !!user,
  });

  if (userLoading) {
    return (
      <div className="container py-8">
        <Skeleton className="h-32 w-full mb-8" />
        <Skeleton className="h-8 w-48 mb-4" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container py-8 text-center">
        <p className="text-muted-foreground">用户不存在</p>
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

  return (
    <div className="container py-8">
      {/* 用户信息卡片 */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="flex items-center gap-6">
            <Avatar className="h-20 w-20">
              <AvatarImage src={user.avatar || undefined} />
              <AvatarFallback className="text-2xl">
                {user.username[0].toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h1 className="text-2xl font-bold">{user.username}</h1>
              {user.bio && (
                <p className="mt-2 text-muted-foreground">{user.bio}</p>
              )}
              <p className="mt-2 text-sm text-muted-foreground flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                加入于 {formatDate(user.created_at)}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 用户文章 */}
      <Tabs defaultValue="articles">
        <TabsList>
          <TabsTrigger value="articles">文章</TabsTrigger>
        </TabsList>

        <TabsContent value="articles" className="mt-6">
          {articlesLoading ? (
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <Skeleton key={i} className="h-32 w-full" />
              ))}
            </div>
          ) : articles?.items.length ? (
            <div className="space-y-4">
              {articles.items.map((article) => (
                <ArticleCard key={article.id} article={article} showAuthor={false} />
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-8">
              该用户还没有发布文章
            </p>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
