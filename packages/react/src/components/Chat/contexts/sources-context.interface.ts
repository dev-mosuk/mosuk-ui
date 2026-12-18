import type { ChatSourceItem } from '@/components/Chat/components/source/component.interface';

export interface ChatSourcesContextProps {
  sources: ChatSourceItem[];
  isOpen: boolean;
  setOpen: (isOpen: boolean) => void;
  maxVisible: number;
  isExpanded: boolean;
  setExpanded: (isExpanded: boolean) => void;
  contentId: string;
}
