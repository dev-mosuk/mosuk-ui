'use client';

import { TextEditorToolbarIconButton } from '@/components/TextEditor/components/TextEditorToolbarIconButton';
import { TextEditorAlignCommand } from '@/components/TextEditor/enums/TextEditor.commands.enums';
import { useTextEditor } from '@/components/TextEditor/hooks/useTextEditor.hook';
import { useTextEditorState } from '@/components/TextEditor/hooks/useTextEditorState.hook';
import type { TextEditorAlignButtonProps } from '@/components/TextEditor/types/TextEditor.types';
import {
  isTextEditorAlignActive,
  runTextEditorAlignCommand,
} from '@/components/TextEditor/utilities/runTextEditorCommand.util';
import { AlignCenter, AlignJustify, AlignLeft, AlignRight } from 'lucide-react';
import React from 'react';

const ALIGN_LABEL: Record<TextEditorAlignCommand, string> = {
  [TextEditorAlignCommand.Left]: 'Align left',
  [TextEditorAlignCommand.Center]: 'Align center',
  [TextEditorAlignCommand.Right]: 'Align right',
  [TextEditorAlignCommand.Justify]: 'Justify',
};

const ALIGN_ICON = {
  [TextEditorAlignCommand.Left]: AlignLeft,
  [TextEditorAlignCommand.Center]: AlignCenter,
  [TextEditorAlignCommand.Right]: AlignRight,
  [TextEditorAlignCommand.Justify]: AlignJustify,
} as const;

export function TextEditorAlignButton({
  align,
  tooltip,
  'aria-label': ariaLabel,
  className,
  children,
}: TextEditorAlignButtonProps) {
  const { editor, isDisabled, isReadOnly } = useTextEditor();
  const resolved = align as TextEditorAlignCommand;
  const isActive = useTextEditorState((instance) =>
    isTextEditorAlignActive(instance, resolved),
  );
  const label = ariaLabel ?? ALIGN_LABEL[resolved];
  const locked = isDisabled || isReadOnly || !editor;
  const Icon = ALIGN_ICON[resolved];

  return (
    <TextEditorToolbarIconButton
      tooltip={tooltip ?? label}
      ariaLabel={label}
      isDisabled={locked}
      isActive={Boolean(isActive)}
      className={className}
      onClick={() => {
        if (!editor) {
          return;
        }

        runTextEditorAlignCommand(editor, resolved);
      }}
    >
      {children ?? <Icon className='size-4' strokeWidth={1.75} aria-hidden />}
    </TextEditorToolbarIconButton>
  );
}
