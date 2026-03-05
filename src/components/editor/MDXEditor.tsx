'use client';

import { FC, useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { Button } from '@/components/ui/button';
import { Maximize2, Minimize2, Eye, Code2, SplitSquareHorizontal, Loader2 } from 'lucide-react';

// 动态导入 MDXEditor 以避免 SSR 问题
const MDXEditorComponent = dynamic(
  () => import('./MDXEditorCore').then((mod) => mod.MDXEditorCore),
  {
    ssr: false,
    loading: () => (
      <div className="border border-violet-500/20 rounded-lg min-h-[400px] flex items-center justify-center bg-muted/30">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Loader2 className="h-5 w-5 animate-spin" />
          <span>加载编辑器...</span>
        </div>
      </div>
    ),
  }
);

interface MDXEditorProps {
  value: string;
  onChange: (value: string) => void;
  onImageUpload?: (file: File) => Promise<string>;
}

type ViewMode = 'rich-text' | 'source' | 'diff';

export const MDXEditor: FC<MDXEditorProps> = ({
  value,
  onChange,
  onImageUpload,
}) => {
  const [viewMode, setViewMode] = useState<ViewMode>('rich-text');
  const [isFullscreen, setIsFullscreen] = useState(false);

  const handleChange = useCallback(
    (newValue: string) => {
      console.log('MDXEditor onChange triggered, content length:', newValue.length);
      onChange(newValue);
    },
    [onChange]
  );

  return (
    <div className={`${isFullscreen ? 'fixed inset-4 z-50 bg-background rounded-lg overflow-hidden border border-violet-500/20' : ''}`}>
      {/* 自定义工具栏 */}
      <div className="flex items-center justify-between px-3 py-2 bg-muted/50 border-b border-violet-500/20">
        <div className="flex items-center gap-2">
          <Button
            variant={viewMode === 'rich-text' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setViewMode('rich-text')}
            className={viewMode === 'rich-text' ? 'bg-violet-500 hover:bg-violet-600 text-white' : ''}
          >
            <Eye className="h-4 w-4 mr-1" />
            预览
          </Button>
          <Button
            variant={viewMode === 'source' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setViewMode('source')}
            className={viewMode === 'source' ? 'bg-violet-500 hover:bg-violet-600 text-white' : ''}
          >
            <Code2 className="h-4 w-4 mr-1" />
            源码
          </Button>
          <Button
            variant={viewMode === 'diff' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setViewMode('diff')}
            className={viewMode === 'diff' ? 'bg-violet-500 hover:bg-violet-600 text-white' : ''}
          >
            <SplitSquareHorizontal className="h-4 w-4 mr-1" />
            分屏
          </Button>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsFullscreen(!isFullscreen)}
          className="hover:bg-violet-500/10"
        >
          {isFullscreen ? (
            <Minimize2 className="h-4 w-4" />
          ) : (
            <Maximize2 className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* 编辑器主体 */}
      <div className={isFullscreen ? 'h-[calc(100%-48px)] overflow-auto' : ''}>
        <MDXEditorComponent
          value={value}
          onChange={handleChange}
          onImageUpload={onImageUpload}
          viewMode={viewMode}
        />
      </div>
    </div>
  );
};

export default MDXEditor;
