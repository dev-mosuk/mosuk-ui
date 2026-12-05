import type { FormHTMLAttributes, ReactNode } from 'react';

export type ChatComposerTextSegment = {
  type: 'text';
  text: string;
};

export type ChatComposerChipSegment = {
  type: 'chip';
  id: string;
  data?: unknown;
};

export type ChatComposerSegment =
  | ChatComposerTextSegment
  | ChatComposerChipSegment;

export type ChatComposerDocument = ChatComposerSegment[];

export type ChatComposerInsertChip = {
  id: string;
  data?: unknown;
  children?: ReactNode;
};

export type ChatComposerEditorApi = {
  insertChip: (chip: ChatComposerInsertChip) => void;
  removeChip: (id: string) => void;
  clear: () => void;
  focus: () => void;
  getDocument: () => ChatComposerDocument;
};

export interface ChatComposerProps extends Omit<
  FormHTMLAttributes<HTMLFormElement>,
  'onSubmit' | 'onChange' | 'defaultValue'
> {
  value?: ChatComposerDocument;
  defaultValue?: ChatComposerDocument;
  onValueChange?: (value: ChatComposerDocument) => void;
  onSubmit?: (value: ChatComposerDocument) => void;
  renderChip?: (segment: ChatComposerChipSegment) => ReactNode;
  isDisabled?: boolean;
  isPending?: boolean;
  onStop?: () => void;
  children?: ReactNode;
}
