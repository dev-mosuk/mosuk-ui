import { ChatApprovalContext } from '@/components/Chat/contexts/approval-context';
import type { ChatApprovalContextProps } from '@/components/Chat/contexts/approval-context.interface';
import { ChatModelContext } from '@/components/Chat/contexts/model-context';
import type { ChatModelContextProps } from '@/components/Chat/contexts/model-context.interface';
import { ChatReasoningContext } from '@/components/Chat/contexts/reasoning-context';
import type { ChatReasoningContextProps } from '@/components/Chat/contexts/reasoning-context.interface';
import { ChatSourcesContext } from '@/components/Chat/contexts/sources-context';
import type { ChatSourcesContextProps } from '@/components/Chat/contexts/sources-context.interface';
import { ChatToolContext } from '@/components/Chat/contexts/tool-context';
import type { ChatToolContextProps } from '@/components/Chat/contexts/tool-context.interface';
import { ChatViewportContext } from '@/components/Chat/contexts/viewport-context';
import type { ChatViewportContextProps } from '@/components/Chat/contexts/viewport-context.interface';
import { useContext } from 'react';

function useRequired<T>(context: T | null, name: string): T {
  if (!context) {
    throw new Error(`${name} must be used within its parent`);
  }

  return context;
}

export function useChatReasoning(): ChatReasoningContextProps {
  return useRequired(
    useContext(ChatReasoningContext),
    'Chat.Message.Reasoning',
  );
}

export function useChatViewportScroll(): ChatViewportContextProps {
  return useRequired(useContext(ChatViewportContext), 'Chat.Viewport');
}

export function useChatTool(): ChatToolContextProps {
  return useRequired(useContext(ChatToolContext), 'Chat.Tool');
}

export function useChatSources(): ChatSourcesContextProps {
  return useRequired(useContext(ChatSourcesContext), 'Chat.Sources');
}

export function useChatModel(): ChatModelContextProps {
  return useRequired(useContext(ChatModelContext), 'Chat.Composer.Model');
}

export function useChatApproval(): ChatApprovalContextProps {
  return useRequired(useContext(ChatApprovalContext), 'Chat.Approval');
}
