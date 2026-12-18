import type { ChatReasoningContextProps } from '@/components/Chat/contexts/reasoning-context.interface';
import { createContext } from 'react';

export const ChatReasoningContext =
  createContext<ChatReasoningContextProps | null>(null);
