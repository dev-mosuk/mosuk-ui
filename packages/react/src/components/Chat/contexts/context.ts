import type { ChatContextProps } from '@/components/Chat/contexts/context.interface';
import { createContext } from 'react';

export const ChatContext = createContext<ChatContextProps | null>(null);
