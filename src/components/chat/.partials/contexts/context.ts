import type { ChatContextProps } from '@/components/chat/.partials/contexts/context.interface';
import { createContext } from 'react';

export const ChatContext = createContext<ChatContextProps | null>(null);
