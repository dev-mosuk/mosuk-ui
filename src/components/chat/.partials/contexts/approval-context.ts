import type { ChatApprovalContextProps } from '@/components/chat/.partials/contexts/approval-context.interface';
import { createContext } from 'react';

export const ChatApprovalContext =
  createContext<ChatApprovalContextProps | null>(null);
