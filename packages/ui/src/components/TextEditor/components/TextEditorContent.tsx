'use client';

import { useTextEditor } from '@/components/TextEditor/hooks/useTextEditor.hook';
import styles from '@/components/TextEditor/styles/styles.module.css';
import type { TextEditorContentProps } from '@/components/TextEditor/types/TextEditor.types';
import { EditorContent } from '@tiptap/react';
import classNames from 'classnames';
import React from 'react';

export function TextEditorContent({
  className,
  ...rest
}: TextEditorContentProps) {
  const { editor } = useTextEditor();

  if (!editor) {
    return null;
  }

  return (
    <EditorContent
      {...rest}
      editor={editor}
      className={classNames(styles.content, className)}
    />
  );
}
