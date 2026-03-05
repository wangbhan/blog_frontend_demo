import { Github, Mail, Heart, Sparkles, Coffee } from 'lucide-react';
import { siteConfig } from '@/lib/config';

export function Footer() {
  return (
    <footer className="border-t bg-gradient-to-b from-background to-muted/30">
      {/* 装饰性顶部渐变线 */}
      <div className="h-1 bg-gradient-to-r from-violet-500 via-purple-500 to-cyan-500" />

      <div className="container py-8 md:py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Copyright - 增强效果 */}
          <div className="flex items-center text-sm text-muted-foreground">
            <Sparkles className="h-4 w-4 mr-2 text-violet-500 animate-pulse" />
            <span>&copy; {new Date().getFullYear()} {siteConfig.name}. Made with</span>
            <Heart className="h-4 w-4 mx-1 text-rose-500 fill-rose-500 animate-pulse" />
            <span>by {siteConfig.author.name}</span>
            <Coffee className="h-4 w-4 ml-1 text-amber-500" />
          </div>

          {/* Social Links - 增强效果 */}
          <div className="flex items-center space-x-4">
            <a
              href={siteConfig.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-violet-500 transition-all hover:scale-110"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href={`mailto:${siteConfig.author.email}`}
              className="text-muted-foreground hover:text-purple-500 transition-all hover:scale-110"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>

          {/* Footer Links */}
          <nav className="flex items-center space-x-6 text-sm">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              关于
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              隐私政策
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              联系我们
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
