import { TextEditorToggleCommand } from '@/components/TextEditor/enums/TextEditor.commands.enums';
import type { LucideIcon } from 'lucide-react';
import {
  Bold,
  Code,
  Code2,
  Highlighter,
  Italic,
  List,
  ListOrdered,
  Quote,
  Strikethrough,
  Subscript,
  Superscript,
  Underline,
} from 'lucide-react';

export const TEXT_EDITOR_TOGGLE_DEFAULT_LABEL: Record<
  TextEditorToggleCommand,
  string
> = {
  [TextEditorToggleCommand.Bold]: 'Bold',
  [TextEditorToggleCommand.Italic]: 'Italic',
  [TextEditorToggleCommand.Underline]: 'Underline',
  [TextEditorToggleCommand.Strike]: 'Strikethrough',
  [TextEditorToggleCommand.Code]: 'Inline code',
  [TextEditorToggleCommand.Blockquote]: 'Blockquote',
  [TextEditorToggleCommand.BulletList]: 'Bullet list',
  [TextEditorToggleCommand.OrderedList]: 'Numbered list',
  [TextEditorToggleCommand.CodeBlock]: 'Code block',
  [TextEditorToggleCommand.Heading1]: 'Heading 1',
  [TextEditorToggleCommand.Heading2]: 'Heading 2',
  [TextEditorToggleCommand.Heading3]: 'Heading 3',
  [TextEditorToggleCommand.Highlight]: 'Highlight',
  [TextEditorToggleCommand.Superscript]: 'Superscript',
  [TextEditorToggleCommand.Subscript]: 'Subscript',
};

export const TEXT_EDITOR_TOGGLE_DEFAULT_ICON: Partial<
  Record<TextEditorToggleCommand, LucideIcon>
> = {
  [TextEditorToggleCommand.Bold]: Bold,
  [TextEditorToggleCommand.Italic]: Italic,
  [TextEditorToggleCommand.Underline]: Underline,
  [TextEditorToggleCommand.Strike]: Strikethrough,
  [TextEditorToggleCommand.Code]: Code,
  [TextEditorToggleCommand.Blockquote]: Quote,
  [TextEditorToggleCommand.BulletList]: List,
  [TextEditorToggleCommand.OrderedList]: ListOrdered,
  [TextEditorToggleCommand.CodeBlock]: Code2,
  [TextEditorToggleCommand.Highlight]: Highlighter,
  [TextEditorToggleCommand.Superscript]: Superscript,
  [TextEditorToggleCommand.Subscript]: Subscript,
};
