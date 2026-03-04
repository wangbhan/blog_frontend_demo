import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArticleList } from '@/components/article/ArticleList';
import { PenSquare } from 'lucide-react';

export default function Home() {
  return (
    <div className="container py-8 md:py-12">
      {/* Hero Section */}
      <section className="text-center mb-12 md:mb-16">
        <h1 className="text-4xl font-bold mb-4">欢迎来到 MyBlog</h1>
        <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
          一个现代化的个人博客系统，支持 Markdown 写作、分类标签、评论互动等功能
        </p>
        <Link href="/write">
          <Button size="lg">
            <PenSquare className="h-4 w-4 mr-2" />
            开始写作
          </Button>
        </Link>
      </section>

      {/* Latest Articles */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">最新文章</h2>
          <Link href="/articles">
            <Button variant="ghost">查看全部</Button>
          </Link>
        </div>
        <ArticleList />
      </section>
    </div>
  );
}
