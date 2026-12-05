import type { ChatToolContextProps } from '@/components/chat/.partials/contexts/tool-context.interface';
import { createContext } from 'react';

export const ChatToolContext = createContext<ChatToolContextProps | null>(null);
