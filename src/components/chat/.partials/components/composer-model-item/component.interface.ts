import type { ChatComposerModel } from '@/components/chat/.partials/components/composer-model/component.interface';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

export interface ChatComposerModelItemProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children'
> {
  model: ChatComposerModel;
  children?: ReactNode;
}
