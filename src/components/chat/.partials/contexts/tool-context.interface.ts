import type { ChatToolState } from '@/components/chat/.partials/components/tool/component.enums';

export interface ChatToolContextProps {
  name: string;
  state: ChatToolState | `${ChatToolState}`;
  input?: unknown;
  output?: unknown;
  argsText?: string;
  errorText?: string;
  isOpen: boolean;
  setOpen: (isOpen: boolean) => void;
  onApprove?: () => void;
  onReject?: () => void;
  contentId: string;
}
