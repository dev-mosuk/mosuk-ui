import type { ChatSourcesContextProps } from '@/components/chat/.partials/contexts/sources-context.interface';
import { createContext } from 'react';

export const ChatSourcesContext = createContext<ChatSourcesContextProps | null>(
  null,
);
