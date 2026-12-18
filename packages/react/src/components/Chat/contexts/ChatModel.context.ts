import { createContext } from 'react';
import type {
  ChatComposerModel,
  ChatComposerModelEffort,
} from '@/components/Chat/components/ChatComposerModel';

export interface ChatModelContextProps {
  models: ChatComposerModel[];
  query: string;
  setQuery: (query: string) => void;
  value: string | null;
  select: (id: string) => void;
  effort: string | null;
  setEffort: (id: string) => void;
  selected: ChatComposerModel | null;
  efforts: ChatComposerModelEffort[];
}
export const ChatModelContext = createContext<ChatModelContextProps | null>(
  null,
);
