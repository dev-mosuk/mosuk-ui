import {
  TextEditorActionCommand,
  TextEditorAlignCommand,
  TextEditorHeadingOption,
  TextEditorToggleCommand,
} from '@/components/TextEditor/enums/TextEditor.commands.enums';
import type { Editor } from '@tiptap/core';

function alignValue(
  command: TextEditorAlignCommand | `${TextEditorAlignCommand}`,
) {
  switch (command) {
    case TextEditorAlignCommand.Left:
      return 'left';
    case TextEditorAlignCommand.Center:
      return 'center';
    case TextEditorAlignCommand.Right:
      return 'right';
    case TextEditorAlignCommand.Justify:
      return 'justify';
    default:
      return 'left';
  }
}

export function runTextEditorToggleCommand(
  editor: Editor,
  command: TextEditorToggleCommand | `${TextEditorToggleCommand}`,
): void {
  const chain = editor.chain().focus();

  switch (command) {
    case TextEditorToggleCommand.Bold:
      chain.toggleBold().run();

      return;
    case TextEditorToggleCommand.Italic:
      chain.toggleItalic().run();

      return;
    case TextEditorToggleCommand.Underline:
      chain.toggleUnderline().run();

      return;
    case TextEditorToggleCommand.Strike:
      chain.toggleStrike().run();

      return;
    case TextEditorToggleCommand.Code:
      chain.toggleCode().run();

      return;
    case TextEditorToggleCommand.Blockquote:
      chain.toggleBlockquote().run();

      return;
    case TextEditorToggleCommand.BulletList:
      chain.toggleBulletList().run();

      return;
    case TextEditorToggleCommand.OrderedList:
      chain.toggleOrderedList().run();

      return;
    case TextEditorToggleCommand.CodeBlock:
      chain.toggleCodeBlock().run();

      return;
    case TextEditorToggleCommand.Heading1:
      chain.toggleHeading({ level: 1 }).run();

      return;
    case TextEditorToggleCommand.Heading2:
      chain.toggleHeading({ level: 2 }).run();

      return;
    case TextEditorToggleCommand.Heading3:
      chain.toggleHeading({ level: 3 }).run();

      return;
    case TextEditorToggleCommand.Highlight:
      chain.toggleHighlight().run();

      return;
    case TextEditorToggleCommand.Superscript:
      chain.toggleSuperscript().run();

      return;
    case TextEditorToggleCommand.Subscript:
      chain.toggleSubscript().run();

      return;
  }
}

export function isTextEditorToggleActive(
  editor: Editor,
  command: TextEditorToggleCommand | `${TextEditorToggleCommand}`,
): boolean {
  switch (command) {
    case TextEditorToggleCommand.Bold:
      return editor.isActive('bold');
    case TextEditorToggleCommand.Italic:
      return editor.isActive('italic');
    case TextEditorToggleCommand.Underline:
      return editor.isActive('underline');
    case TextEditorToggleCommand.Strike:
      return editor.isActive('strike');
    case TextEditorToggleCommand.Code:
      return editor.isActive('code');
    case TextEditorToggleCommand.Blockquote:
      return editor.isActive('blockquote');
    case TextEditorToggleCommand.BulletList:
      return editor.isActive('bulletList');
    case TextEditorToggleCommand.OrderedList:
      return editor.isActive('orderedList');
    case TextEditorToggleCommand.CodeBlock:
      return editor.isActive('codeBlock');
    case TextEditorToggleCommand.Heading1:
      return editor.isActive('heading', { level: 1 });
    case TextEditorToggleCommand.Heading2:
      return editor.isActive('heading', { level: 2 });
    case TextEditorToggleCommand.Heading3:
      return editor.isActive('heading', { level: 3 });
    case TextEditorToggleCommand.Highlight:
      return editor.isActive('highlight');
    case TextEditorToggleCommand.Superscript:
      return editor.isActive('superscript');
    case TextEditorToggleCommand.Subscript:
      return editor.isActive('subscript');
    default:
      return false;
  }
}

export function runTextEditorActionCommand(
  editor: Editor,
  action: TextEditorActionCommand | `${TextEditorActionCommand}`,
): void {
  const chain = editor.chain().focus();

  switch (action) {
    case TextEditorActionCommand.Undo:
      chain.undo().run();

      return;
    case TextEditorActionCommand.Redo:
      chain.redo().run();

      return;
    case TextEditorActionCommand.ClearFormatting:
      chain.clearNodes().unsetAllMarks().run();

      return;
  }
}

export function isTextEditorActionDisabled(
  editor: Editor,
  action: TextEditorActionCommand | `${TextEditorActionCommand}`,
): boolean {
  switch (action) {
    case TextEditorActionCommand.Undo:
      return !editor.can().undo();
    case TextEditorActionCommand.Redo:
      return !editor.can().redo();
    case TextEditorActionCommand.ClearFormatting:
      return false;
    default:
      return false;
  }
}

export function runTextEditorAlignCommand(
  editor: Editor,
  command: TextEditorAlignCommand | `${TextEditorAlignCommand}`,
): void {
  editor.chain().focus().setTextAlign(alignValue(command)).run();
}

export function isTextEditorAlignActive(
  editor: Editor,
  command: TextEditorAlignCommand | `${TextEditorAlignCommand}`,
): boolean {
  return editor.isActive({ textAlign: alignValue(command) });
}

export function resolveTextEditorHeadingOption(
  editor: Editor,
): TextEditorHeadingOption {
  if (editor.isActive('heading', { level: 1 })) {
    return TextEditorHeadingOption.Heading1;
  }

  if (editor.isActive('heading', { level: 2 })) {
    return TextEditorHeadingOption.Heading2;
  }

  if (editor.isActive('heading', { level: 3 })) {
    return TextEditorHeadingOption.Heading3;
  }

  return TextEditorHeadingOption.Paragraph;
}

export function runTextEditorHeadingOption(
  editor: Editor,
  option: TextEditorHeadingOption | `${TextEditorHeadingOption}`,
): void {
  const chain = editor.chain().focus();

  switch (option) {
    case TextEditorHeadingOption.Paragraph:
      chain.setParagraph().run();

      return;
    case TextEditorHeadingOption.Heading1:
      chain.toggleHeading({ level: 1 }).run();

      return;
    case TextEditorHeadingOption.Heading2:
      chain.toggleHeading({ level: 2 }).run();

      return;
    case TextEditorHeadingOption.Heading3:
      chain.toggleHeading({ level: 3 }).run();

      return;
  }
}
