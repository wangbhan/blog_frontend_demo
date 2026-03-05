'use client';

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useUserStore } from '@/store/userStore';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  PenSquare, Search, User as UserIcon, Settings, LogOut,
  Rocket, Zap, BookOpen, LayoutDashboard
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { siteConfig } from '@/lib/config';

export function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const { user, isAuthenticated, logout } = useUserStore();

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo - 增强发光效果 */}
        <Link href="/" className="flex items-center space-x-2 group">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-violet-500 via-purple-500 to-cyan-500 rounded-lg blur-md opacity-60 group-hover:opacity-100 transition-opacity" />
            <div className="relative bg-gradient-to-r from-violet-500 via-purple-500 to-cyan-500 p-2 rounded-lg">
              <Rocket className="h-5 w-5 text-white" />
            </div>
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent">
            {siteConfig.name}
          </span>
        </Link>

        {/* Navigation - 添加图标 */}
        <nav className="hidden md:flex items-center space-x-6">
          <Link href="/" className={cn(
            "text-sm font-medium transition-colors hover:text-primary relative py-2 flex items-center gap-1.5",
            pathname === "/" ? "text-primary" : "text-muted-foreground"
          )}>
            <Zap className="h-4 w-4" />
            首页
            {pathname === "/" && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-violet-500 via-purple-500 to-cyan-500 rounded-full" />
            )}
          </Link>
          <Link href="/articles" className={cn(
            "text-sm font-medium transition-colors hover:text-primary relative py-2 flex items-center gap-1.5",
            pathname.startsWith("/articles") ? "text-primary" : "text-muted-foreground"
          )}>
            <BookOpen className="h-4 w-4" />
            文章
            {pathname.startsWith("/articles") && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-violet-500 via-purple-500 to-cyan-500 rounded-full" />
            )}
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center space-x-4">
          <Link href="/search">
            <Button variant="ghost" size="icon" className="hover:bg-violet-500/10 hover:text-violet-500">
              <Search className="h-5 w-5" />
            </Button>
          </Link>

          {isAuthenticated && user ? (
            <>
              <Link href="/write">
                <Button variant="ghost" size="icon" className="hover:bg-violet-500/10 hover:text-violet-500">
                  <PenSquare className="h-5 w-5" />
                </Button>
              </Link>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-8 w-8 ring-2 ring-violet-500/20">
                      <AvatarImage src={user.avatar || undefined} alt={user.username} />
                      <AvatarFallback className="bg-gradient-to-r from-violet-500 to-cyan-500 text-white">
                        {user.username[0].toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <div className="flex items-center justify-start gap-2 p-2">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium">{user.username}</p>
                      <p className="text-xs text-muted-foreground">{user.email}</p>
                    </div>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href={`/user/${user.id}`} className="cursor-pointer">
                      <UserIcon className="mr-2 h-4 w-4" />
                      个人主页
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/settings" className="cursor-pointer">
                      <Settings className="mr-2 h-4 w-4" />
                      设置
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/admin/categories" className="cursor-pointer">
                      <LayoutDashboard className="mr-2 h-4 w-4" />
                      管理后台
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-destructive focus:text-destructive">
                    <LogOut className="mr-2 h-4 w-4" />
                    退出登录
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <div className="flex items-center space-x-2">
              <Link href="/login">
                <Button variant="ghost" className="hover:text-violet-500">登录</Button>
              </Link>
              <Link href="/register">
                <Button className="bg-gradient-to-r from-violet-500 to-cyan-500 hover:from-violet-600 hover:to-cyan-600 text-white">
                  注册
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
