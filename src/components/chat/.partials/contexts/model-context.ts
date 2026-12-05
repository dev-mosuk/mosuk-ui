import type { ChatModelContextProps } from '@/components/chat/.partials/contexts/model-context.interface';
import { createContext } from 'react';

export const ChatModelContext = createContext<ChatModelContextProps | null>(
  null,
);
