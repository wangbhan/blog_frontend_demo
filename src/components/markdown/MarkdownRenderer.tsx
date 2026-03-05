'use client';

import { FC, useMemo } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import { cn } from '@/lib/utils';

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

export const MarkdownRenderer: FC<MarkdownRendererProps> = ({
  content,
  className,
}) => {
  const components = useMemo(
    () => ({
      // 自定义图片渲染 - 懒加载
      img: ({
        src,
        alt,
        ...props
      }: React.ImgHTMLAttributes<HTMLImageElement>) => (
        <img
          src={src}
          alt={alt}
          className="rounded-lg max-w-full h-auto"
          loading="lazy"
          {...props}
        />
      ),
      // 自定义链接渲染 - 外链新窗口
      a: ({
        href,
        children,
        ...props
      }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
        <a
          href={href}
          target={href?.startsWith('http') ? '_blank' : undefined}
          rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
          className="text-primary hover:underline"
          {...props}
        >
          {children}
        </a>
      ),
      // 自定义代码块渲染
      pre: ({ children, ...props }: React.HTMLAttributes<HTMLPreElement>) => (
        <pre
          className="!bg-muted rounded-lg p-4 overflow-x-auto border border-border/50"
          {...props}
        >
          {children}
        </pre>
      ),
      code: ({
        className: codeClassName,
        children,
        ...props
      }: React.HTMLAttributes<HTMLElement>) => {
        const isInline = !codeClassName;
        return isInline ? (
          <code
            className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono"
            {...props}
          >
            {children}
          </code>
        ) : (
          <code className={codeClassName} {...props}>
            {children}
          </code>
        );
      },
      // 自定义表格渲染
      table: ({ children, ...props }: React.HTMLAttributes<HTMLTableElement>) => (
        <div className="overflow-x-auto my-4">
          <table
            className="min-w-full border-collapse border border-border"
            {...props}
          >
            {children}
          </table>
        </div>
      ),
      th: ({ children, ...props }: React.HTMLAttributes<HTMLTableCellElement>) => (
        <th
          className="border border-border px-4 py-2 bg-muted font-semibold text-left"
          {...props}
        >
          {children}
        </th>
      ),
      td: ({ children, ...props }: React.HTMLAttributes<HTMLTableCellElement>) => (
        <td className="border border-border px-4 py-2" {...props}>
          {children}
        </td>
      ),
      // 自定义引用块渲染
      blockquote: ({
        children,
        ...props
      }: React.BlockquoteHTMLAttributes<HTMLQuoteElement>) => (
        <blockquote
          className="border-l-4 border-primary/50 pl-4 italic text-muted-foreground my-4"
          {...props}
        >
          {children}
        </blockquote>
      ),
    }),
    []
  );

  return (
    <div className={cn('markdown-body', className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        components={components}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};
