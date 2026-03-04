'use client';

import { useState } from 'react';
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
import MDXEditorComponent from '@/components/editor/MDXEditor';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import type { Category, Tag } from '@/types';

export default function WritePage() {
  const router = useRouter();
  const { isAuthenticated } = useUserStore();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [summary, setSummary] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [categoryId, setCategoryId] = useState<string>('');
  const [selectedTags, setSelectedTags] = useState<number[]>([]);
  const [status, setStatus] = useState<'draft' | 'published'>('draft');

  // 获取分类列表
  const { data: categories } = useQuery<Category[]>({
    queryKey: ['categories'],
    queryFn: categoryApi.getList,
    enabled: isAuthenticated,
  });

  // 获取标签列表
  const { data: tags } = useQuery<Tag[]>({
    queryKey: ['tags'],
    queryFn: tagApi.getList,
    enabled: isAuthenticated,
  });

  // 创建文章
  const createArticle = useMutation({
    mutationFn: articleApi.create,
    onSuccess: (data) => {
      router.push(`/articles/${data.id}`);
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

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
    const result = await uploadApi.uploadImage(file);
    return result.url;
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
      <Link href="/articles" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="h-4 w-4 mr-1" />
        返回
      </Link>

      <Card>
        <CardHeader>
          <CardTitle>{status === 'published' ? '发布文章' : '保存草稿'}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* 标题 */}
            <div className="space-y-2">
              <Label htmlFor="title">标题</Label>
              <Input
                id="title"
                placeholder="输入文章标题..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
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
              />
            </div>

            {/* 封面图 */}
            <div className="space-y-2">
              <Label htmlFor="coverImage">封面图URL</Label>
              <Input
                id="coverImage"
                placeholder="输入封面图URL..."
                value={coverImage}
                onChange={(e) => setCoverImage(e.target.value)}
              />
            </div>

            {/* 分类 */}
            <div className="space-y-2">
              <Label>分类</Label>
              <Select value={categoryId} onValueChange={setCategoryId}>
                <SelectTrigger>
                  <SelectValue placeholder="选择分类" />
                </SelectTrigger>
                <SelectContent>
                  {(Array.isArray(categories) ? categories : []).map((category) => (
                    <SelectItem key={category.id} value={String(category.id)}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* 标签 */}
            <div className="space-y-2">
              <Label>标签</Label>
              <div className="flex flex-wrap gap-2">
                {(Array.isArray(tags) ? tags : []).map((tag) => (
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
                  >
                    {tag.name}
                  </Button>
                ))}
              </div>
            </div>

            {/* 内容编辑器 */}
            <div className="space-y-2">
              <Label>内容</Label>
              <MDXEditorComponent
                value={content}
                onChange={setContent}
                onImageUpload={handleImageUpload}
              />
            </div>

            {/* 提交按钮 */}
            <div className="flex gap-4">
              <Button
                type="submit"
                variant="outline"
                onClick={() => setStatus('draft')}
                disabled={createArticle.isPending}
              >
                保存草稿
              </Button>
              <Button
                type="submit"
                onClick={() => setStatus('published')}
                disabled={createArticle.isPending}
              >
                {createArticle.isPending ? '发布中...' : '发布文章'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
