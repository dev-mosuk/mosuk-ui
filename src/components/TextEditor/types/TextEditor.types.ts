import type {
  TextEditorActionCommand,
  TextEditorAlignCommand,
  TextEditorToggleCommand,
} from '@/components/TextEditor/enums/TextEditor.commands.enums';
import type { TextEditorVariant } from '@/components/TextEditor/enums/TextEditor.enums';
import type {
  Editor,
  EditorOptions,
  Extensions,
  JSONContent,
} from '@tiptap/core';
import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';

export type TextEditorValueChangeDetails = {
  html: string;
  text: string;
  isEmpty: boolean;
  characters: number;
  words: number;
};

export type TextEditorProps = {
  variant?: TextEditorVariant | `${TextEditorVariant}`;
  placeholder?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
  extensions?: Extensions;
  editorOptions?: Partial<EditorOptions>;
  value?: JSONContent;
  defaultValue?: JSONContent;
  maxLength?: number;
  isDisabled?: boolean;
  isReadOnly?: boolean;
  style?: CSSProperties;
  className?: string;
  onValueChange?: (
    value: JSONContent,
    details: TextEditorValueChangeDetails,
  ) => void;
  children?: ReactNode;
};

export type TextEditorContentProps = {
  className?: string;
} & Omit<HTMLAttributes<HTMLDivElement>, 'className'>;

export type TextEditorContextProps = {
  editor: Editor | null;
  isDisabled: boolean;
  isReadOnly: boolean;
  maxLength?: number;
};

export type UseTextEditorProps = TextEditorContextProps;

export type UseTextEditorStateSelector<T> = (editor: Editor) => T;

export type TextEditorToolbarProps = {
  className?: string;
  children?: ReactNode;
} & Omit<HTMLAttributes<HTMLDivElement>, 'className' | 'children'>;

export type TextEditorToolbarGroupProps = {
  className?: string;
  children?: ReactNode;
} & Omit<HTMLAttributes<HTMLDivElement>, 'className' | 'children'>;

export type TextEditorToggleButtonProps = {
  command: TextEditorToggleCommand | `${TextEditorToggleCommand}`;
  tooltip?: ReactNode;
  'aria-label'?: string;
  className?: string;
  children?: ReactNode;
};

export type TextEditorActionButtonProps = {
  action: TextEditorActionCommand | `${TextEditorActionCommand}`;
  tooltip?: ReactNode;
  'aria-label'?: string;
  className?: string;
  children?: ReactNode;
};

export type TextEditorCommandButtonProps = {
  onCommand: (editor: Editor) => void | boolean;
  isActive?: boolean | ((editor: Editor) => boolean);
  isDisabled?: boolean | ((editor: Editor) => boolean);
  tooltip?: ReactNode;
  'aria-label'?: string;
  className?: string;
  children?: ReactNode;
};

export type TextEditorAlignButtonProps = {
  align: TextEditorAlignCommand | `${TextEditorAlignCommand}`;
  tooltip?: ReactNode;
  'aria-label'?: string;
  className?: string;
  children?: ReactNode;
};

export type TextEditorHeadingSelectProps = {
  className?: string;
  size?: number;
};

export type TextEditorLinkPopoverProps = {
  className?: string;
  tooltip?: ReactNode;
};
