'use client';

import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { searchApi } from '@/lib/api';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArticleCard } from '@/components/article/ArticleCard';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Search as SearchIcon } from 'lucide-react';
import Link from 'next/link';

function SearchContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [keyword, setKeyword] = useState(initialQuery);
  const [searchTerm, setSearchTerm] = useState(initialQuery);
  const [activeTab, setActiveTab] = useState('all');

  const { data, isLoading } = useQuery({
    queryKey: ['search', searchTerm, activeTab],
    queryFn: () =>
      searchApi.search({
        q: searchTerm,
        type: activeTab === 'all' ? undefined : activeTab,
      }),
    enabled: !!searchTerm,
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchTerm(keyword);
  };

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold mb-8">搜索</h1>

      {/* 搜索框 */}
      <form onSubmit={handleSearch} className="flex gap-2 mb-8">
        <Input
          type="search"
          placeholder="搜索文章、用户、标签..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          className="max-w-xl"
        />
        <Button type="submit">
          <SearchIcon className="h-4 w-4 mr-2" />
          搜索
        </Button>
      </form>

      {/* 搜索结果 */}
      {searchTerm && (
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="all">全部</TabsTrigger>
            <TabsTrigger value="article">文章</TabsTrigger>
            <TabsTrigger value="user">用户</TabsTrigger>
            <TabsTrigger value="tag">标签</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-6">
            {isLoading ? (
              <p className="text-muted-foreground">搜索中...</p>
            ) : (
              <div className="space-y-8">
                {data?.articles && data.articles.length > 0 && (
                  <div>
                    <h2 className="text-lg font-semibold mb-4">文章</h2>
                    <div className="space-y-4">
                      {data.articles.map((article) => (
                        <ArticleCard key={article.id} article={article} />
                      ))}
                    </div>
                  </div>
                )}
                {data?.users && data.users.length > 0 && (
                  <div>
                    <h2 className="text-lg font-semibold mb-4">用户</h2>
                    <div className="grid gap-4 md:grid-cols-2">
                      {data.users.map((user) => (
                        <Link
                          key={user.id}
                          href={`/user/${user.id}`}
                          className="flex items-center gap-3 p-4 border rounded-lg hover:bg-accent"
                        >
                          <Avatar>
                            <AvatarImage src={user.avatar || undefined} />
                            <AvatarFallback>{user.username[0]}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{user.username}</p>
                            {user.bio && (
                              <p className="text-sm text-muted-foreground line-clamp-1">
                                {user.bio}
                              </p>
                            )}
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
                {data?.tags && data.tags.length > 0 && (
                  <div>
                    <h2 className="text-lg font-semibold mb-4">标签</h2>
                    <div className="flex flex-wrap gap-2">
                      {data.tags.map((tag) => (
                        <Link key={tag.id} href={`/articles?tag=${tag.id}`}>
                          <Badge variant="outline" className="text-sm py-1 px-3">
                            #{tag.name}
                          </Badge>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
                {!data?.articles?.length && !data?.users?.length && !data?.tags?.length && (
                  <p className="text-center text-muted-foreground py-8">
                    未找到相关结果
                  </p>
                )}
              </div>
            )}
          </TabsContent>

          <TabsContent value="article" className="mt-6">
            {isLoading ? (
              <p className="text-muted-foreground">搜索中...</p>
            ) : data?.articles?.length ? (
              <div className="space-y-4">
                {data.articles.map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground py-8">未找到相关文章</p>
            )}
          </TabsContent>

          <TabsContent value="user" className="mt-6">
            {isLoading ? (
              <p className="text-muted-foreground">搜索中...</p>
            ) : data?.users?.length ? (
              <div className="grid gap-4 md:grid-cols-2">
                {data.users.map((user) => (
                  <Link
                    key={user.id}
                    href={`/user/${user.id}`}
                    className="flex items-center gap-3 p-4 border rounded-lg hover:bg-accent"
                  >
                    <Avatar>
                      <AvatarImage src={user.avatar || undefined} />
                      <AvatarFallback>{user.username[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{user.username}</p>
                      {user.bio && (
                        <p className="text-sm text-muted-foreground line-clamp-1">
                          {user.bio}
                        </p>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground py-8">未找到相关用户</p>
            )}
          </TabsContent>

          <TabsContent value="tag" className="mt-6">
            {isLoading ? (
              <p className="text-muted-foreground">搜索中...</p>
            ) : data?.tags?.length ? (
              <div className="flex flex-wrap gap-2">
                {data.tags.map((tag) => (
                  <Link key={tag.id} href={`/articles?tag=${tag.id}`}>
                    <Badge variant="outline" className="text-sm py-1 px-3">
                      #{tag.name}
                    </Badge>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground py-8">未找到相关标签</p>
            )}
          </TabsContent>
        </Tabs>
      )}

      {!searchTerm && (
        <p className="text-center text-muted-foreground py-8">
          输入关键词开始搜索
        </p>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <div className="container py-8">
        <Skeleton className="h-10 w-24 mb-8" />
        <Skeleton className="h-10 max-w-xl mb-8" />
      </div>
    }>
      <SearchContent />
    </Suspense>
  );
}
