'use client';

import { TextEditorToolbarIconButton } from '@/components/TextEditor/components/TextEditorToolbarIconButton';
import { TextEditorToggleCommand } from '@/components/TextEditor/enums/TextEditor.commands.enums';
import { useTextEditor } from '@/components/TextEditor/hooks/useTextEditor.hook';
import { useTextEditorState } from '@/components/TextEditor/hooks/useTextEditorState.hook';
import styles from '@/components/TextEditor/styles/styles.module.css';
import type { TextEditorToggleButtonProps } from '@/components/TextEditor/types/TextEditor.types';
import {
  isTextEditorToggleActive,
  runTextEditorToggleCommand,
} from '@/components/TextEditor/utilities/runTextEditorCommand.util';
import {
  TEXT_EDITOR_TOGGLE_DEFAULT_ICON,
  TEXT_EDITOR_TOGGLE_DEFAULT_LABEL,
} from '@/components/TextEditor/utilities/textEditorToggleButtonMeta.util';
import React from 'react';

export function TextEditorToggleButton({
  command,
  tooltip,
  'aria-label': ariaLabel,
  className,
  children,
}: TextEditorToggleButtonProps) {
  const { editor, isDisabled, isReadOnly } = useTextEditor();
  const resolvedCommand = command as TextEditorToggleCommand;
  const isActive = useTextEditorState((instance) =>
    isTextEditorToggleActive(instance, resolvedCommand),
  );
  const label =
    ariaLabel ??
    TEXT_EDITOR_TOGGLE_DEFAULT_LABEL[resolvedCommand] ??
    String(command);
  const Icon = TEXT_EDITOR_TOGGLE_DEFAULT_ICON[resolvedCommand];
  const locked = isDisabled || isReadOnly || !editor;

  const content =
    children ??
    (Icon ? (
      <Icon className='size-4' strokeWidth={1.75} aria-hidden />
    ) : (
      <span className={styles.toolbarButtonLabel}>{label}</span>
    ));

  const handleClick = () => {
    if (!editor) {
      return;
    }

    runTextEditorToggleCommand(editor, resolvedCommand);
  };

  return (
    <TextEditorToolbarIconButton
      tooltip={tooltip ?? label}
      ariaLabel={label}
      isDisabled={locked}
      isActive={Boolean(isActive)}
      className={className}
      onClick={handleClick}
    >
      {content}
    </TextEditorToolbarIconButton>
  );
}
