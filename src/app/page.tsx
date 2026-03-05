import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArticleList } from '@/components/article/ArticleList';
import { PenSquare, Sparkles, Rocket, BookOpen, Zap, Code2, Palette, Terminal } from 'lucide-react';
import { siteConfig } from '@/lib/config';

export default function Home() {
  return (
    <div className="container py-8 md:py-12">
      {/* Hero Section - 增强视觉效果 */}
      <section className="text-center mb-12 md:mb-16 relative">
        {/* 装饰性背景图标 */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <Code2 className="absolute top-0 left-10 h-8 w-8 text-violet-500/20 animate-pulse" />
          <Palette className="absolute top-10 right-20 h-6 w-6 text-cyan-500/20 animate-pulse" style={{ animationDelay: '0.3s' }} />
          <Terminal className="absolute bottom-5 left-1/4 h-7 w-7 text-purple-500/20 animate-pulse" style={{ animationDelay: '0.5s' }} />
          <Zap className="absolute top-20 left-1/3 h-5 w-5 text-blue-500/20 animate-pulse" style={{ animationDelay: '0.7s' }} />
        </div>

        <div className="relative">
          {/* 装饰图标 */}
          <div className="flex justify-center mb-4">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full blur-xl opacity-50 animate-pulse" />
              <div className="relative bg-gradient-to-r from-violet-500 to-cyan-500 p-4 rounded-full">
                <Rocket className="h-8 w-8 text-white animate-bounce" />
              </div>
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent">
              欢迎来到 {siteConfig.name}
            </span>
          </h1>

          <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
            <Sparkles className="inline h-4 w-4 mr-1 text-amber-500" />
            一个现代化的个人博客系统，支持 Markdown 写作、分类标签、评论互动等功能
          </p>

          <div className="flex justify-center gap-4">
            <Link href="/write">
              <Button size="lg" className="bg-gradient-to-r from-violet-500 to-cyan-500 hover:from-violet-600 hover:to-cyan-600 text-white animate-glow">
                <PenSquare className="h-4 w-4 mr-2" />
                开始写作
              </Button>
            </Link>
            <Link href="/articles">
              <Button size="lg" variant="outline" className="border-violet-500 text-violet-500 hover:bg-violet-500/10">
                <BookOpen className="h-4 w-4 mr-2" />
                浏览文章
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Latest Articles */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Zap className="h-6 w-6 text-amber-500" />
            最新文章
          </h2>
          <Link href="/articles">
            <Button variant="ghost" className="hover:text-violet-500">查看全部</Button>
          </Link>
        </div>
        <ArticleList />
      </section>
    </div>
  );
}
