'use client';

import { FC } from 'react';
import {
  MDXEditor,
  headingsPlugin,
  listsPlugin,
  quotePlugin,
  thematicBreakPlugin,
  markdownShortcutPlugin,
  linkPlugin,
  linkDialogPlugin,
  imagePlugin,
  tablePlugin,
  codeBlockPlugin,
  codeMirrorPlugin,
  diffSourcePlugin,
  toolbarPlugin,
  BoldItalicUnderlineToggles,
  BlockTypeSelect,
  CreateLink,
  InsertImage,
  InsertTable,
  ListsToggle,
  UndoRedo,
  Separator,
} from '@mdxeditor/editor';
import '@mdxeditor/editor/style.css';

interface MDXEditorCoreProps {
  value: string;
  onChange: (value: string) => void;
  onImageUpload?: (file: File) => Promise<string>;
  viewMode: 'rich-text' | 'source' | 'diff';
}

export const MDXEditorCore: FC<MDXEditorCoreProps> = ({
  value,
  onChange,
  onImageUpload,
  viewMode,
}) => {
  return (
    <div className="border-x border-b border-violet-500/20 rounded-b-lg overflow-hidden">
      <MDXEditor
        markdown={value}
        onChange={onChange}
        className="min-h-[400px]"
        contentEditableClassName="prose prose-neutral dark:prose-invert max-w-none min-h-[350px] p-4 focus:outline-none"
        plugins={[
          headingsPlugin(),
          listsPlugin(),
          quotePlugin(),
          thematicBreakPlugin(),
          markdownShortcutPlugin(),
          linkPlugin(),
          linkDialogPlugin(),
          imagePlugin({
            imageUploadHandler: onImageUpload,
          }),
          tablePlugin(),
          codeBlockPlugin({ defaultCodeBlockLanguage: 'javascript' }),
          codeMirrorPlugin({
            codeBlockLanguages: {
              js: 'JavaScript',
              ts: 'TypeScript',
              tsx: 'TypeScript React',
              jsx: 'JavaScript React',
              python: 'Python',
              css: 'CSS',
              html: 'HTML',
              json: 'JSON',
              bash: 'Bash',
              markdown: 'Markdown',
              sql: 'SQL',
              go: 'Go',
              rust: 'Rust',
            },
          }),
          diffSourcePlugin({
            viewMode: viewMode === 'diff' ? 'diff' : viewMode === 'source' ? 'source' : 'rich-text',
          }),
          toolbarPlugin({
            toolbarContents: () => (
              <>
                <UndoRedo />
                <Separator />
                <BlockTypeSelect />
                <BoldItalicUnderlineToggles />
                <Separator />
                <ListsToggle />
                <Separator />
                <CreateLink />
                <InsertImage />
                <InsertTable />
              </>
            ),
          }),
        ]}
      />
    </div>
  );
};

export default MDXEditorCore;
