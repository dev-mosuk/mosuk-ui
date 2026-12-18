import type { TextEditorContextProps } from '@/components/TextEditor/types/TextEditor.types';
import { createContext } from 'react';

export const TextEditorContext = createContext<TextEditorContextProps | null>(
  null,
);
