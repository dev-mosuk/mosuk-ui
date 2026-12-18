import type { ChatModelContextProps } from '@/components/Chat/contexts/model-context.interface';
import { createContext } from 'react';

export const ChatModelContext = createContext<ChatModelContextProps | null>(
  null,
);
