import type { ChatReasoningContextProps } from '@/components/chat/.partials/contexts/reasoning-context.interface';
import { createContext } from 'react';

export const ChatReasoningContext =
  createContext<ChatReasoningContextProps | null>(null);
