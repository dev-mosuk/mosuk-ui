import type { ChatToolContextProps } from '@/components/Chat/contexts/tool-context.interface';
import { createContext } from 'react';

export const ChatToolContext = createContext<ChatToolContextProps | null>(null);
