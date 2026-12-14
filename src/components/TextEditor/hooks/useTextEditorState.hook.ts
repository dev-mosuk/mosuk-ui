'use client';

import { useTextEditor } from '@/components/TextEditor/hooks/useTextEditor.hook';
import type { UseTextEditorStateSelector } from '@/components/TextEditor/types/TextEditor.types';
import { useEditorState } from '@tiptap/react';

export function useTextEditorState<T>(
  selector: UseTextEditorStateSelector<T>,
  equalityFn?: (a: T, b: T | null) => boolean,
): T | null {
  const { editor } = useTextEditor();

  return useEditorState({
    editor,
    selector: (snapshot) =>
      snapshot.editor ? selector(snapshot.editor) : (null as T),
    equalityFn,
  });
}
