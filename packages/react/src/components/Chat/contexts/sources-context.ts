import type { ChatSourcesContextProps } from '@/components/Chat/contexts/sources-context.interface';
import { createContext } from 'react';

export const ChatSourcesContext = createContext<ChatSourcesContextProps | null>(
  null,
);
