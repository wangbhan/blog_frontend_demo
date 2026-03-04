import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Eye, Heart, Calendar } from 'lucide-react';
import type { Article } from '@/types';

interface ArticleCardProps {
  article: Article;
  showAuthor?: boolean;
}

export function ArticleCard({ article, showAuthor = true }: ArticleCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <Link href={`/articles/${article.id}`}>
      <Card className="group hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden">
        <CardContent className="p-0">
          <div className="flex flex-col md:flex-row">
            {/* 封面图 */}
            {article.cover_image && (
              <div className="md:w-48 md:h-32 h-40 relative overflow-hidden">
                <Image
                  src={article.cover_image}
                  alt={article.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-200"
                />
              </div>
            )}
            {/* 内容 */}
            <div className="flex-1 p-4">
              <h2 className="text-lg font-semibold line-clamp-2 group-hover:text-primary transition-colors">
                {article.title}
              </h2>
              {article.summary && (
                <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                  {article.summary}
                </p>
              )}
              <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                <div className="flex items-center gap-4">
                  {showAuthor && (
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {formatDate(article.created_at)}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <Eye className="h-3 w-3" />
                    {article.view_count}
                  </span>
                  <span className="flex items-center gap-1">
                    <Heart className="h-3 w-3" />
                    {article.like_count}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
