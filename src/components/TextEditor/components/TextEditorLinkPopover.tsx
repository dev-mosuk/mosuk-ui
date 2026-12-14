'use client';

import { Button } from '@/components/button';
import { Input } from '@/components/input';
import { Popover } from '@/components/popover';
import {
  TEXT_EDITOR_LINK_POPOVER_BUTTON_SIZE,
  TEXT_EDITOR_TOOLBAR_BUTTON_SIZE,
} from '@/components/TextEditor/constants/TextEditor.toolbar.constant';
import { useTextEditor } from '@/components/TextEditor/hooks/useTextEditor.hook';
import { useTextEditorState } from '@/components/TextEditor/hooks/useTextEditorState.hook';
import styles from '@/components/TextEditor/styles/styles.module.css';
import type { TextEditorLinkPopoverProps } from '@/components/TextEditor/types/TextEditor.types';
import classNames from 'classnames';
import { Link2 } from 'lucide-react';
import React, { useState } from 'react';

export function TextEditorLinkPopover({
  className,
}: TextEditorLinkPopoverProps) {
  const { editor, isDisabled, isReadOnly } = useTextEditor();
  const isLinkActive = useTextEditorState((instance) =>
    instance.isActive('link'),
  );
  const [href, setHref] = useState('');

  const locked = isDisabled || isReadOnly || !editor;

  const applyLink = () => {
    if (!editor || !href.trim()) {
      return;
    }

    editor
      .chain()
      .focus()
      .extendMarkRange('link')
      .setLink({ href: href.trim() })
      .run();
  };

  const unsetLink = () => {
    if (!editor) {
      return;
    }

    editor.chain().focus().unsetLink().run();
    setHref('');
  };

  return (
    <Popover
      onOpenChange={(isOpen) => {
        if (!isOpen || !editor) {
          return;
        }

        setHref(String(editor.getAttributes('link').href ?? ''));
      }}
    >
      <Popover.Open
        as={Button}
        type='button'
        size={TEXT_EDITOR_TOOLBAR_BUTTON_SIZE}
        format={Button.ENUMS.Format.Icon}
        variant={Button.ENUMS.Variant.Ghost}
        press={Button.ENUMS.Press.None}
        isDisabled={locked}
        isActive={Boolean(isLinkActive)}
        aria-label='Link'
        className={classNames(styles.toolbarButton, className)}
      >
        <Link2 className='size-4' strokeWidth={1.75} aria-hidden />
      </Popover.Open>
      <Popover.Overview>
        <Popover.Overview.Popup className={styles.linkPopoverContent}>
          <Input
            type='url'
            value={href}
            placeholder='https://'
            aria-label='Link URL'
            onChange={(event) => {
              setHref(event.target.value);
            }}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault();
                applyLink();
              }
            }}
          />
          <div className={styles.linkPopoverActions}>
            <Button
              type='button'
              size={TEXT_EDITOR_LINK_POPOVER_BUTTON_SIZE}
              variant={Button.ENUMS.Variant.Ghost}
              onClick={unsetLink}
            >
              Remove
            </Button>
            <Button
              type='button'
              size={TEXT_EDITOR_LINK_POPOVER_BUTTON_SIZE}
              variant={Button.ENUMS.Variant.Primary}
              onClick={applyLink}
            >
              Apply
            </Button>
          </div>
        </Popover.Overview.Popup>
      </Popover.Overview>
    </Popover>
  );
}
