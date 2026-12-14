'use client';

import { TextEditorToolbarIconButton } from '@/components/TextEditor/components/TextEditorToolbarIconButton';
import { TextEditorActionCommand } from '@/components/TextEditor/enums/TextEditor.commands.enums';
import { useTextEditor } from '@/components/TextEditor/hooks/useTextEditor.hook';
import { useTextEditorState } from '@/components/TextEditor/hooks/useTextEditorState.hook';
import type { TextEditorActionButtonProps } from '@/components/TextEditor/types/TextEditor.types';
import {
  isTextEditorActionDisabled,
  runTextEditorActionCommand,
} from '@/components/TextEditor/utilities/runTextEditorCommand.util';
import { Redo2, RemoveFormatting, Undo2 } from 'lucide-react';
import React from 'react';

const ACTION_LABEL: Record<TextEditorActionCommand, string> = {
  [TextEditorActionCommand.Undo]: 'Undo',
  [TextEditorActionCommand.Redo]: 'Redo',
  [TextEditorActionCommand.ClearFormatting]: 'Clear formatting',
};

const ACTION_ICON = {
  [TextEditorActionCommand.Undo]: Undo2,
  [TextEditorActionCommand.Redo]: Redo2,
  [TextEditorActionCommand.ClearFormatting]: RemoveFormatting,
} as const;

export function TextEditorActionButton({
  action,
  tooltip,
  'aria-label': ariaLabel,
  className,
  children,
}: TextEditorActionButtonProps) {
  const { editor, isDisabled, isReadOnly } = useTextEditor();
  const resolved = action as TextEditorActionCommand;
  const label = ariaLabel ?? ACTION_LABEL[resolved];
  const commandDisabled = useTextEditorState((instance) =>
    isTextEditorActionDisabled(instance, resolved),
  );
  const locked =
    isDisabled || isReadOnly || !editor || Boolean(commandDisabled);
  const Icon = ACTION_ICON[resolved];

  return (
    <TextEditorToolbarIconButton
      tooltip={tooltip ?? label}
      ariaLabel={label}
      isDisabled={locked}
      className={className}
      onClick={() => {
        if (!editor) {
          return;
        }

        runTextEditorActionCommand(editor, resolved);
      }}
    >
      {children ?? <Icon className='size-4' strokeWidth={1.75} aria-hidden />}
    </TextEditorToolbarIconButton>
  );
}
