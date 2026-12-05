import type { HTMLAttributes, ReactNode } from 'react';

export type ChatComposerModelEffortTone = 'max' | 'ultra';

export interface ChatComposerModelEffort {
  id: string;
  name: string;
  tone?: ChatComposerModelEffortTone;
}

export interface ChatComposerModel {
  id: string;
  name: string;
  provider?: string;
  description?: string;
  isDisabled?: boolean;
  efforts?: ChatComposerModelEffort[];
  defaultEffort?: string;
}

export interface ChatComposerModelProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'children' | 'onChange' | 'defaultValue'
> {
  models: ChatComposerModel[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  effort?: string;
  defaultEffort?: string;
  onEffortChange?: (effort: string) => void;
  children?: ReactNode;
}
