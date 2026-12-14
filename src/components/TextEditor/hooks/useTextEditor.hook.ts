'use client';

import { TextEditorContext } from '@/components/TextEditor/contexts/TextEditor.context';
import type { UseTextEditorProps } from '@/components/TextEditor/types/TextEditor.types';
import { useContext } from 'react';

export function useTextEditor(): UseTextEditorProps {
  const context = useContext(TextEditorContext);

  if (!context) {
    throw new Error('useTextEditor must be used within <TextEditor>');
  }

  return context;
}
