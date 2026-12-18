import { createContext } from 'react';
import type {
  ChatComposerChipSegment,
  ChatComposerDocument,
  ChatComposerEditorApi,
  ChatComposerInsertChip,
} from '@/components/Chat/components/ChatComposer';
import type { ReactNode } from 'react';

export interface ChatContextProps {
  value: ChatComposerDocument;
  setValue: (value: ChatComposerDocument) => void;
  submit: () => void;
  insertChip: (chip: ChatComposerInsertChip) => void;
  removeChip: (id: string) => void;
  registerEditor: (api: ChatComposerEditorApi | null) => void;
  renderChip?: (segment: ChatComposerChipSegment) => ReactNode;
  isDisabled: boolean;
  isPending: boolean;
  canSubmit: boolean;
  stop: () => void;
  focus: () => void;
}
export const ChatContext = createContext<ChatContextProps | null>(null);
