'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useQuery, useMutation } from '@tanstack/react-query';
import { articleApi, categoryApi, tagApi, uploadApi } from '@/lib/api';
import { useUserStore } from '@/store/userStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import MDXEditor from '@/components/editor/MDXEditor';
import { ArrowLeft, PenTool, FileText, Tag, Image, Save, Send, Sparkles, Loader2, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import type { Category, Tag as TagType } from '@/types';

export default function WritePage() {
  const router = useRouter();
  const { isAuthenticated, user } = useUserStore();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [summary, setSummary] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [categoryId, setCategoryId] = useState<string>('');
  const [selectedTags, setSelectedTags] = useState<number[]>([]);
  const [status, setStatus] = useState<'draft' | 'published'>('draft');

  // 调试：检查认证状态
  useEffect(() => {
    console.log('WritePage - isAuthenticated:', isAuthenticated);
    console.log('WritePage - user:', user);
  }, [isAuthenticated, user]);

  // 获取分类列表
  const {
    data: categories,
    isLoading: categoriesLoading,
    isError: categoriesError,
    error: categoriesErrorData
  } = useQuery<Category[]>({
    queryKey: ['categories'],
    queryFn: async () => {
      console.log('Fetching categories...');
      const result = await categoryApi.getList();
      console.log('Categories result:', result);
      return result;
    },
    enabled: isAuthenticated,
  });

  // 获取标签列表
  const {
    data: tags,
    isLoading: tagsLoading,
    isError: tagsError,
    error: tagsErrorData
  } = useQuery<TagType[]>({
    queryKey: ['tags'],
    queryFn: async () => {
      console.log('Fetching tags...');
      const result = await tagApi.getList();
      console.log('Tags result:', result);
      return result;
    },
    enabled: isAuthenticated,
  });

  // 创建文章
  const createArticle = useMutation({
    mutationFn: async (data: Parameters<typeof articleApi.create>[0]) => {
      console.log('Creating article with data:', data);
      return articleApi.create(data);
    },
    onSuccess: (data) => {
      console.log('Article created successfully:', data);
      router.push(`/articles/${data.id}`);
    },
    onError: (error) => {
      console.error('Failed to create article:', error);
      alert('发布失败，请检查网络连接和登录状态');
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    console.log('Form submitted');
    console.log('Title:', title);
    console.log('Content length:', content.length);
    console.log('CategoryId:', categoryId);
    console.log('SelectedTags:', selectedTags);
    console.log('Status:', status);

    if (!title.trim()) {
      alert('请输入文章标题');
      return;
    }

    if (!content.trim()) {
      alert('请输入文章内容');
      return;
    }

    createArticle.mutate({
      title,
      content,
      summary: summary || undefined,
      cover_image: coverImage || undefined,
      category_id: categoryId ? Number(categoryId) : undefined,
      tag_ids: selectedTags,
      status,
    });
  };

  const handleImageUpload = async (file: File): Promise<string> => {
    console.log('Uploading image:', file.name);
    const result = await uploadApi.uploadImage(file);
    console.log('Upload result:', result);
    return result.url;
  };

  const handleContentChange = (newContent: string) => {
    console.log('Content changed, length:', newContent.length);
    setContent(newContent);
  };

  if (!isAuthenticated) {
    return (
      <div className="container py-8 text-center">
        <p className="text-muted-foreground">请先登录后再写文章</p>
        <Link href="/login">
          <Button className="mt-4">去登录</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-8 max-w-4xl">
      {/* 返回按钮 */}
      <Link href="/articles" className="inline-flex items-center text-sm text-muted-foreground hover:text-violet-500 transition-colors mb-6 group">
        <ArrowLeft className="h-4 w-4 mr-1 group-hover:-translate-x-1 transition-transform" />
        返回
      </Link>

      <Card className="border-violet-500/20 shadow-lg shadow-violet-500/5">
        <CardHeader className="bg-gradient-to-r from-violet-500/10 to-cyan-500/10">
          <CardTitle className="flex items-center gap-2">
            <PenTool className="h-5 w-5 text-violet-500" />
            {status === 'published' ? '发布文章' : '保存草稿'}
            <Sparkles className="h-4 w-4 text-amber-500 animate-pulse" />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* 标题 */}
            <div className="space-y-2">
              <Label htmlFor="title" className="flex items-center gap-1.5">
                <FileText className="h-4 w-4 text-violet-500" />
                标题
              </Label>
              <Input
                id="title"
                placeholder="输入文章标题..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="border-violet-500/20 focus:border-violet-500"
              />
            </div>

            {/* 摘要 */}
            <div className="space-y-2">
              <Label htmlFor="summary">摘要</Label>
              <Textarea
                id="summary"
                placeholder="输入文章摘要..."
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                rows={3}
                className="border-violet-500/20 focus:border-violet-500"
              />
            </div>

            {/* 封面图 */}
            <div className="space-y-2">
              <Label htmlFor="coverImage" className="flex items-center gap-1.5">
                <Image className="h-4 w-4 text-cyan-500" />
                封面图URL
              </Label>
              <Input
                id="coverImage"
                placeholder="输入封面图URL..."
                value={coverImage}
                onChange={(e) => setCoverImage(e.target.value)}
                className="border-violet-500/20 focus:border-violet-500"
              />
            </div>

            {/* 分类 */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1.5">
                <Tag className="h-4 w-4 text-purple-500" />
                分类
              </Label>
              {categoriesLoading ? (
                <div className="flex items-center gap-2 text-muted-foreground py-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  加载分类中...
                </div>
              ) : categoriesError ? (
                <div className="flex items-center gap-2 text-destructive py-2">
                  <AlertCircle className="h-4 w-4" />
                  加载分类失败: {String(categoriesErrorData)}
                </div>
              ) : !categories || categories.length === 0 ? (
                <p className="text-muted-foreground py-2">暂无分类，请先在后台创建</p>
              ) : (
                <Select value={categoryId} onValueChange={setCategoryId}>
                  <SelectTrigger className="border-violet-500/20 focus:border-violet-500">
                    <SelectValue placeholder="选择分类" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category.id} value={String(category.id)}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>

            {/* 标签 */}
            <div className="space-y-2">
              <Label>标签</Label>
              {tagsLoading ? (
                <div className="flex items-center gap-2 text-muted-foreground py-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  加载标签中...
                </div>
              ) : tagsError ? (
                <div className="flex items-center gap-2 text-destructive py-2">
                  <AlertCircle className="h-4 w-4" />
                  加载标签失败: {String(tagsErrorData)}
                </div>
              ) : !tags || tags.length === 0 ? (
                <p className="text-muted-foreground py-2">暂无标签，请先在后台创建</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <Button
                      key={tag.id}
                      type="button"
                      variant={selectedTags.includes(tag.id) ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => {
                        setSelectedTags((prev) =>
                          prev.includes(tag.id)
                            ? prev.filter((id) => id !== tag.id)
                            : [...prev, tag.id]
                        );
                      }}
                      className={selectedTags.includes(tag.id) ? 'bg-violet-500 hover:bg-violet-600' : 'border-violet-500/20 hover:border-violet-500'}
                    >
                      {tag.name}
                    </Button>
                  ))}
                </div>
              )}
            </div>

            {/* 内容编辑器 */}
            <div className="space-y-2">
              <Label>内容</Label>
              <MDXEditor
                value={content}
                onChange={handleContentChange}
                onImageUpload={handleImageUpload}
              />
              {/* 调试信息 */}
              <p className="text-xs text-muted-foreground">
                当前内容长度: {content.length} 字符
              </p>
            </div>

            {/* 提交按钮 */}
            <div className="flex gap-4">
              <Button
                type="submit"
                variant="outline"
                onClick={() => setStatus('draft')}
                disabled={createArticle.isPending}
                className="border-violet-500 text-violet-500 hover:bg-violet-500/10"
              >
                <Save className="h-4 w-4 mr-2" />
                保存草稿
              </Button>
              <Button
                type="submit"
                onClick={() => setStatus('published')}
                disabled={createArticle.isPending}
                className="bg-gradient-to-r from-violet-500 to-cyan-500 hover:from-violet-600 hover:to-cyan-600 text-white"
              >
                <Send className="h-4 w-4 mr-2" />
                {createArticle.isPending ? '发布中...' : '发布文章'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
