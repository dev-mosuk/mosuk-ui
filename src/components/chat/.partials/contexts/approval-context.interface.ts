import type {
  ChatApprovalAnswer,
  ChatApprovalQuestion,
} from '@/components/chat/.partials/components/approval/component.interface';

export interface ChatApprovalContextProps {
  questions: ChatApprovalQuestion[];
  index: number;
  question: ChatApprovalQuestion | null;
  selected: string[];
  toggleOption: (id: string) => void;
  custom: string;
  setCustom: (value: string) => void;
  skip: () => void;
  continue: () => void;
  dismiss: () => void;
  goTo: (index: number) => void;
  answers: Record<string, ChatApprovalAnswer>;
  skippedCount: number;
}
