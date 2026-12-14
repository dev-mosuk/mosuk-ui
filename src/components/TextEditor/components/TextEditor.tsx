'use client';

import {
  TEXT_EDITOR_DEFAULT_ARIA_LABEL,
  TEXT_EDITOR_DEFAULT_IS_DISABLED,
  TEXT_EDITOR_DEFAULT_IS_READ_ONLY,
  TEXT_EDITOR_DEFAULT_PLACEHOLDER,
  TEXT_EDITOR_DEFAULT_VARIANT,
} from '@/components/TextEditor/constants/TextEditor.default.constant';
import { TextEditorContext } from '@/components/TextEditor/contexts/TextEditor.context';
import styles from '@/components/TextEditor/styles/styles.module.css';
import type {
  TextEditorProps,
  TextEditorValueChangeDetails,
} from '@/components/TextEditor/types/TextEditor.types';
import { buildTextEditorExtensions } from '@/components/TextEditor/utilities/buildTextEditorExtensions.util';
import type { JSONContent } from '@tiptap/core';
import { useEditor } from '@tiptap/react';
import classNames from 'classnames';
import React, { useEffect, useMemo, useRef, type CSSProperties } from 'react';

function getValueChangeDetails(
  editor: NonNullable<ReturnType<typeof useEditor>>,
): TextEditorValueChangeDetails {
  const storage = editor.storage.characterCount as
    | {
        characters?: () => number;
        words?: () => number;
      }
    | undefined;

  return {
    html: editor.getHTML(),
    text: editor.getText(),
    isEmpty: editor.isEmpty,
    characters: storage?.characters?.() ?? editor.getText().length,
    words: storage?.words?.() ?? 0,
  };
}

function isJsonContentEqual(a: JSONContent, b: JSONContent): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function TextEditor({
  variant = TEXT_EDITOR_DEFAULT_VARIANT,
  placeholder = TEXT_EDITOR_DEFAULT_PLACEHOLDER,
  'aria-label': ariaLabel = TEXT_EDITOR_DEFAULT_ARIA_LABEL,
  'aria-labelledby': ariaLabelledBy,
  'aria-describedby': ariaDescribedBy,
  extensions,
  editorOptions,
  value,
  defaultValue,
  maxLength,
  isDisabled = TEXT_EDITOR_DEFAULT_IS_DISABLED,
  isReadOnly = TEXT_EDITOR_DEFAULT_IS_READ_ONLY,
  style,
  className,
  onValueChange,
  children,
}: TextEditorProps) {
  const onValueChangeRef = useRef(onValueChange);
  onValueChangeRef.current = onValueChange;

  const mergedExtensions = useMemo(
    () =>
      buildTextEditorExtensions({
        placeholder,
        maxLength,
        extra: [...(editorOptions?.extensions ?? []), ...(extensions ?? [])],
      }),
    [placeholder, maxLength, editorOptions?.extensions, extensions],
  );

  const editable = !isDisabled && !isReadOnly;

  const editor = useEditor(
    {
      ...editorOptions,
      extensions: mergedExtensions,
      immediatelyRender: false,
      content: value ?? defaultValue,
      editable,
      editorProps: {
        ...editorOptions?.editorProps,
        attributes: {
          ...editorOptions?.editorProps?.attributes,
          role: 'textbox',
          'aria-multiline': 'true',
          ...(ariaLabelledBy
            ? { 'aria-labelledby': ariaLabelledBy }
            : { 'aria-label': ariaLabel }),
          ...(ariaDescribedBy ? { 'aria-describedby': ariaDescribedBy } : null),
          ...(isReadOnly && !isDisabled ? { 'aria-readonly': 'true' } : null),
          ...(isDisabled ? { 'aria-disabled': 'true' } : null),
        },
      },
      onUpdate: (props) => {
        editorOptions?.onUpdate?.(props);

        const next = props.editor.getJSON();
        onValueChangeRef.current?.(next, getValueChangeDetails(props.editor));
      },
    },
    [mergedExtensions],
  );

  useEffect(() => {
    if (!editor) {
      return;
    }

    editor.setEditable(editable);

    editor.setOptions({
      editorProps: {
        ...editorOptions?.editorProps,
        attributes: {
          ...editorOptions?.editorProps?.attributes,
          role: 'textbox',
          'aria-multiline': 'true',
          ...(ariaLabelledBy
            ? { 'aria-labelledby': ariaLabelledBy }
            : { 'aria-label': ariaLabel }),
          ...(ariaDescribedBy ? { 'aria-describedby': ariaDescribedBy } : null),
          ...(isReadOnly && !isDisabled ? { 'aria-readonly': 'true' } : null),
          ...(isDisabled ? { 'aria-disabled': 'true' } : null),
        },
      },
    });
  }, [
    editor,
    editable,
    editorOptions?.editorProps,
    ariaLabel,
    ariaLabelledBy,
    ariaDescribedBy,
    isDisabled,
    isReadOnly,
  ]);

  useEffect(() => {
    if (!editor || value === undefined) {
      return;
    }

    const current = editor.getJSON();

    if (!isJsonContentEqual(current, value)) {
      editor.commands.setContent(value, { emitUpdate: false });
    }
  }, [editor, value]);

  useEffect(() => {
    if (!editor || maxLength === undefined) {
      return;
    }

    const characterCount = editor.extensionManager.extensions.find(
      (extension) => extension.name === 'characterCount',
    );

    if (characterCount) {
      characterCount.options.limit = maxLength;
    }
  }, [editor, maxLength]);

  const contextValue = useMemo(
    () => ({
      editor,
      isDisabled,
      isReadOnly,
      maxLength,
    }),
    [editor, isDisabled, isReadOnly, maxLength],
  );

  return (
    <TextEditorContext.Provider value={contextValue}>
      <div
        style={style as CSSProperties}
        className={classNames(
          'mosuk-text-editor',
          'group/text-editor',
          styles.textEditor,
          className,
        )}
        data-variant={variant}
        data-disabled={isDisabled || undefined}
        data-readonly={isReadOnly && !isDisabled ? true : undefined}
      >
        {editor ? children : <div className={styles.loading} />}
      </div>
    </TextEditorContext.Provider>
  );
}
