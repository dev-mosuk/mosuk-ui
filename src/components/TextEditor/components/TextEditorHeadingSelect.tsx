'use client';

import { ListBox } from '@/components/list-box';
import { Select } from '@/components/select';
import { TEXT_EDITOR_TOOLBAR_BUTTON_SIZE } from '@/components/TextEditor/constants/TextEditor.toolbar.constant';
import { TextEditorHeadingOption } from '@/components/TextEditor/enums/TextEditor.commands.enums';
import { useTextEditor } from '@/components/TextEditor/hooks/useTextEditor.hook';
import { useTextEditorState } from '@/components/TextEditor/hooks/useTextEditorState.hook';
import styles from '@/components/TextEditor/styles/styles.module.css';
import type { TextEditorHeadingSelectProps } from '@/components/TextEditor/types/TextEditor.types';
import {
  resolveTextEditorHeadingOption,
  runTextEditorHeadingOption,
} from '@/components/TextEditor/utilities/runTextEditorCommand.util';
import classNames from 'classnames';
import React from 'react';

const HEADING_ITEMS: {
  id: TextEditorHeadingOption;
  label: string;
}[] = [
  { id: TextEditorHeadingOption.Paragraph, label: 'Paragraph' },
  { id: TextEditorHeadingOption.Heading1, label: 'Heading 1' },
  { id: TextEditorHeadingOption.Heading2, label: 'Heading 2' },
  { id: TextEditorHeadingOption.Heading3, label: 'Heading 3' },
];

export function TextEditorHeadingSelect({
  className,
  size = TEXT_EDITOR_TOOLBAR_BUTTON_SIZE,
}: TextEditorHeadingSelectProps) {
  const { editor, isDisabled, isReadOnly } = useTextEditor();
  const activeOption = useTextEditorState((instance) =>
    resolveTextEditorHeadingOption(instance),
  );

  const locked = isDisabled || isReadOnly || !editor;
  const selected = activeOption ?? TextEditorHeadingOption.Paragraph;

  return (
    <Select
      isDisabled={locked}
      selected={[selected]}
      onSelectChange={(ids) => {
        const next = ids[0] as TextEditorHeadingOption | undefined;

        if (!editor || !next) {
          return;
        }

        runTextEditorHeadingOption(editor, next);
      }}
      placeholder='Style'
    >
      <Select.Open
        size={size}
        className={classNames(styles.headingSelect, className)}
      >
        <Select.Input aria-label='Text style' />
      </Select.Open>
      <Select.Overview>
        <Select.Overview.Popup className={styles.headingSelectPopup}>
          <ListBox>
            {HEADING_ITEMS.map((item) => (
              <ListBox.Item key={item.id} id={item.id} textValue={item.label}>
                {item.label}
              </ListBox.Item>
            ))}
          </ListBox>
        </Select.Overview.Popup>
      </Select.Overview>
    </Select>
  );
}
