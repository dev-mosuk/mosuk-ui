import type { ChatSourceItem } from '@/components/chat/.partials/components/source/component.interface';

export interface ChatSourcesContextProps {
  sources: ChatSourceItem[];
  isOpen: boolean;
  setOpen: (isOpen: boolean) => void;
  maxVisible: number;
  isExpanded: boolean;
  setExpanded: (isExpanded: boolean) => void;
  contentId: string;
}
