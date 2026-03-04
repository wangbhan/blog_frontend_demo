'use client';

import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { commentApi } from '@/lib/api';
import { useUserStore } from '@/store/userStore';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import type { CommentTree } from '@/types';

interface CommentSectionProps {
  articleId: number;
  comments: CommentTree[];
}

export function CommentSection({ articleId, comments }: CommentSectionProps) {
  const [content, setContent] = useState('');
  const { user, isAuthenticated } = useUserStore();
  const queryClient = useQueryClient();

  const createComment = useMutation({
    mutationFn: (data: { content: string; article_id: number; parent_id?: number }) =>
      commentApi.create(data),
    onSuccess: () => {
      setContent('');
      queryClient.invalidateQueries({ queryKey: ['article', articleId] });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    createComment.mutate({ content, article_id: articleId });
  };

  return (
    <section className="space-y-6">
      <h2 className="text-xl font-bold">评论 ({comments.length})</h2>

      {/* 发表评论 */}
      {isAuthenticated ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          <Textarea
            placeholder="写下你的评论..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={4}
          />
          <Button type="submit" disabled={!content.trim() || createComment.isPending}>
            {createComment.isPending ? '发表中...' : '发表评论'}
          </Button>
        </form>
      ) : (
        <Card>
          <CardContent className="py-6 text-center text-muted-foreground">
            请{' '}
            <a href="/login" className="text-primary hover:underline">
              登录
            </a>
            {' '}后发表评论
          </CardContent>
        </Card>
      )}

      {/* 评论列表 */}
      <div className="space-y-4">
        {comments.map((comment) => (
          <CommentItem
            key={comment.id}
            comment={comment}
            articleId={articleId}
            depth={0}
          />
        ))}
      </div>

      {comments.length === 0 && (
        <p className="text-center text-muted-foreground py-8">
          暂无评论，快来发表第一条评论吧！
        </p>
      )}
    </section>
  );
}

interface CommentItemProps {
  comment: CommentTree;
  articleId: number;
  depth: number;
}

function CommentItem({ comment, articleId, depth }: CommentItemProps) {
  const [showReplyInput, setShowReplyInput] = useState(false);
  const [replyContent, setReplyContent] = useState('');
  const { user, isAuthenticated } = useUserStore();
  const queryClient = useQueryClient();

  const createComment = useMutation({
    mutationFn: (data: { content: string; article_id: number; parent_id?: number }) =>
      commentApi.create(data),
    onSuccess: () => {
      setReplyContent('');
      setShowReplyInput(false);
      queryClient.invalidateQueries({ queryKey: ['article', articleId] });
    },
  });

  const handleReply = () => {
    if (!replyContent.trim()) return;
    createComment.mutate({
      content: replyContent,
      article_id: articleId,
      parent_id: comment.id,
    });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className={`${depth > 0 ? 'ml-8' : ''}`}>
      <Card>
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Avatar className="h-8 w-8">
              <AvatarImage src={comment.user.avatar || undefined} />
              <AvatarFallback>{comment.user.username[0]}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-medium text-sm">{comment.user.username}</span>
                <span className="text-xs text-muted-foreground">
                  {formatDate(comment.created_at)}
                </span>
              </div>
              <p className="mt-1 text-sm whitespace-pre-wrap">{comment.content}</p>
              {isAuthenticated && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="mt-2 h-7 px-2 text-xs"
                  onClick={() => setShowReplyInput(!showReplyInput)}
                >
                  回复
                </Button>
              )}
            </div>
          </div>

          {showReplyInput && (
            <div className="mt-3 ml-11 space-y-2">
              <Textarea
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                placeholder={`回复 ${comment.user.username}...`}
                rows={2}
              />
              <div className="flex gap-2">
                <Button
                  size="sm"
                  onClick={handleReply}
                  disabled={!replyContent.trim() || createComment.isPending}
                >
                  发送
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setShowReplyInput(false)}
                >
                  取消
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* 子评论 */}
      {comment.replies?.map((reply) => (
        <CommentItem
          key={reply.id}
          comment={reply}
          articleId={articleId}
          depth={depth + 1}
        />
      ))}
    </div>
  );
}
