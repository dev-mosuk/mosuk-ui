import type { ChatViewportContextProps } from '@/components/chat/.partials/contexts/viewport-context.interface';
import { createContext } from 'react';

export const ChatViewportContext =
  createContext<ChatViewportContextProps | null>(null);
