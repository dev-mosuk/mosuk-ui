import type { ListBoxContextProps } from '@/components/ListBox/contexts/context.interface';
import type { KeyboardEvent, RefObject } from 'react';

export type UseListBoxProps = ListBoxContextProps;

export interface UseListBoxKeyboardProps {
  listRef: RefObject<HTMLUListElement | null>;
  onKeyDown: (event: KeyboardEvent<HTMLUListElement>) => void;
}
