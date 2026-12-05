import type { ChatComposerChipSegment } from '@/components/chat/.partials/components/composer/component.interface';
import type { HTMLAttributes, ReactNode } from 'react';

export interface ChatComposerInputProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'children' | 'onChange'
> {
  placeholder?: string;
  renderChip?: (segment: ChatComposerChipSegment) => ReactNode;
  isDisabled?: boolean;
  isReadOnly?: boolean;
}
