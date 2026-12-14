'use client';

import { TextEditorToolbarIconButton } from '@/components/TextEditor/components/TextEditorToolbarIconButton';
import { useTextEditor } from '@/components/TextEditor/hooks/useTextEditor.hook';
import { useTextEditorState } from '@/components/TextEditor/hooks/useTextEditorState.hook';
import type { TextEditorCommandButtonProps } from '@/components/TextEditor/types/TextEditor.types';
import React from 'react';

export function TextEditorCommandButton({
  onCommand,
  isActive: isActiveProp,
  isDisabled: isDisabledProp,
  tooltip,
  'aria-label': ariaLabel,
  className,
  children,
}: TextEditorCommandButtonProps) {
  const { editor, isDisabled, isReadOnly } = useTextEditor();

  const derivedActive = useTextEditorState((instance) => {
    if (typeof isActiveProp === 'function') {
      return isActiveProp(instance);
    }

    return Boolean(isActiveProp);
  });

  const derivedCommandDisabled = useTextEditorState((instance) => {
    if (typeof isDisabledProp === 'function') {
      return isDisabledProp(instance);
    }

    return Boolean(isDisabledProp);
  });

  const locked =
    isDisabled || isReadOnly || !editor || Boolean(derivedCommandDisabled);

  return (
    <TextEditorToolbarIconButton
      tooltip={tooltip}
      ariaLabel={ariaLabel ?? 'Editor command'}
      isDisabled={locked}
      isActive={Boolean(derivedActive)}
      className={className}
      onClick={() => {
        if (!editor) {
          return;
        }

        onCommand(editor);
      }}
    >
      {children}
    </TextEditorToolbarIconButton>
  );
}
