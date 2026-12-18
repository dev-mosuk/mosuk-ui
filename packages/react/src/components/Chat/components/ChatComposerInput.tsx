'use client';

import { ChatComposerChip } from '@/components/Chat/components/ChatComposerChip';
import type {
  ChatComposerChipSegment,
  ChatComposerDocument,
  ChatComposerEditorApi,
  ChatComposerInsertChip,
} from '@/components/Chat/components/ChatComposer';
import { useChat } from '@/components/Chat/hooks/useChat.hook';
import styles from '@/components/Chat/styles/styles.module.css';
import {
  ZERO_WIDTH_SPACE,
  chatComposerDocumentsEqual,
  serializeComposerEditor,
} from '@/components/Chat/utilities/chatComposerDocument.utility';
import classNames from 'classnames';
import React, {
  type KeyboardEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import type { HTMLAttributes } from 'react';

export interface ChatComposerInputProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'children' | 'onChange'
> {
  placeholder?: string;
  renderChip?: (segment: ChatComposerChipSegment) => ReactNode;
  isDisabled?: boolean;
  isReadOnly?: boolean;
}
type ChipMount = {
  id: string;
  data?: unknown;
  children: ReactNode;
  element: HTMLElement;
};

function defaultRenderChip(segment: ChatComposerChipSegment): ReactNode {
  const label =
    segment.data &&
    typeof segment.data === 'object' &&
    'name' in segment.data &&
    typeof (segment.data as { name?: unknown }).name === 'string'
      ? (segment.data as { name: string }).name
      : segment.id;

  return <ChatComposerChip>{label}</ChatComposerChip>;
}

function configureChipHost(host: HTMLElement) {
  host.dataset.chip = '';
  host.contentEditable = 'false';
  host.className = styles.chipHost;
}

export function ChatComposerInput({
  placeholder,
  renderChip: renderChipProp,
  isDisabled,
  isReadOnly,
  className,
  onKeyDown,
  onInput,
  onPaste,
  onBlur,
  ...rest
}: ChatComposerInputProps) {
  const {
    value,
    setValue,
    submit,
    canSubmit,
    isPending,
    stop,
    isDisabled: contextDisabled,
    registerEditor,
    renderChip: contextRenderChip,
  } = useChat();

  const editorRef = useRef<HTMLDivElement>(null);
  const dataByIdRef = useRef(new Map<string, unknown>());
  const mountsRef = useRef<ChipMount[]>([]);
  const skipSyncRef = useRef(false);
  const [mounts, setMounts] = useState<ChipMount[]>([]);
  const [isEmpty, setIsEmpty] = useState(true);

  const disabled = isDisabled ?? contextDisabled;
  const readOnly = isReadOnly ?? false;
  const renderChip = renderChipProp ?? contextRenderChip ?? defaultRenderChip;

  const syncMounts = useCallback((next: ChipMount[]) => {
    mountsRef.current = next;
    setMounts(next);
  }, []);

  const emitDocument = useCallback(() => {
    const editor = editorRef.current;

    if (!editor) {
      return;
    }

    const connected = mountsRef.current.filter(
      (mount) => mount.element.isConnected,
    );

    if (connected.length !== mountsRef.current.length) {
      syncMounts(connected);
    }

    for (const mount of connected) {
      if (mount.data !== undefined) {
        dataByIdRef.current.set(mount.id, mount.data);
      }
    }

    for (const id of Array.from(dataByIdRef.current.keys())) {
      if (!connected.some((mount) => mount.id === id)) {
        dataByIdRef.current.delete(id);
      }
    }

    const nextDocument = serializeComposerEditor(editor, dataByIdRef.current);
    setIsEmpty(nextDocument.length === 0);
    skipSyncRef.current = true;
    setValue(nextDocument);
  }, [setValue, syncMounts]);

  const clearEditor = useCallback(() => {
    const editor = editorRef.current;

    if (!editor) {
      return;
    }

    editor.innerHTML = '';
    dataByIdRef.current.clear();
    syncMounts([]);
    setIsEmpty(true);
  }, [syncMounts]);

  const placeCaretAfter = useCallback((node: Node) => {
    const selection = window.getSelection();

    if (!selection) {
      return;
    }

    const range = document.createRange();
    range.setStartAfter(node);
    range.collapse(true);
    selection.removeAllRanges();
    selection.addRange(range);
  }, []);

  const insertChipAtCaret = useCallback(
    (chip: ChatComposerInsertChip) => {
      const editor = editorRef.current;

      if (!editor || disabled || readOnly) {
        return;
      }

      editor.focus();

      const selection = window.getSelection();
      let range: Range | null = null;

      if (
        selection &&
        selection.rangeCount > 0 &&
        editor.contains(selection.getRangeAt(0).commonAncestorContainer)
      ) {
        range = selection.getRangeAt(0);
      } else {
        range = document.createRange();
        range.selectNodeContents(editor);
        range.collapse(false);
      }

      range.deleteContents();

      const host = document.createElement('span');
      host.dataset.chipId = chip.id;
      configureChipHost(host);

      const trailing = document.createTextNode(ZERO_WIDTH_SPACE);

      range.insertNode(trailing);
      range.insertNode(host);
      placeCaretAfter(trailing);

      if (chip.data !== undefined) {
        dataByIdRef.current.set(chip.id, chip.data);
      }

      const children =
        chip.children ??
        renderChip({
          type: 'chip',
          id: chip.id,
          data: chip.data,
        });

      const nextMounts = [
        ...mountsRef.current.filter((mount) => mount.id !== chip.id),
        {
          id: chip.id,
          data: chip.data,
          children,
          element: host,
        },
      ];

      syncMounts(nextMounts);
      emitDocument();
    },
    [disabled, emitDocument, placeCaretAfter, readOnly, renderChip, syncMounts],
  );

  const removeChipById = useCallback(
    (id: string) => {
      const mount = mountsRef.current.find((item) => item.id === id);

      if (!mount) {
        return;
      }

      const next = mount.element.nextSibling;
      if (
        next?.nodeType === Node.TEXT_NODE &&
        ((next as Text).textContent === ZERO_WIDTH_SPACE ||
          (next as Text).textContent === '')
      ) {
        next.remove();
      }

      mount.element.remove();
      dataByIdRef.current.delete(id);
      syncMounts(mountsRef.current.filter((item) => item.id !== id));
      emitDocument();
    },
    [emitDocument, syncMounts],
  );

  const hydrateDocument = useCallback(
    (documentValue: ChatComposerDocument) => {
      const editor = editorRef.current;

      if (!editor) {
        return;
      }

      editor.innerHTML = '';
      dataByIdRef.current.clear();

      const nextMounts: ChipMount[] = [];
      const fragment = document.createDocumentFragment();

      for (const segment of documentValue) {
        if (segment.type === 'text') {
          fragment.appendChild(document.createTextNode(segment.text));
          continue;
        }

        const host = document.createElement('span');
        host.dataset.chipId = segment.id;
        configureChipHost(host);
        fragment.appendChild(host);
        fragment.appendChild(document.createTextNode(ZERO_WIDTH_SPACE));

        if (segment.data !== undefined) {
          dataByIdRef.current.set(segment.id, segment.data);
        }

        nextMounts.push({
          id: segment.id,
          data: segment.data,
          children: renderChip(segment),
          element: host,
        });
      }

      editor.appendChild(fragment);
      syncMounts(nextMounts);
      setIsEmpty(documentValue.length === 0);
    },
    [renderChip, syncMounts],
  );

  useLayoutEffect(() => {
    const api: ChatComposerEditorApi = {
      insertChip: insertChipAtCaret,
      removeChip: removeChipById,
      clear: () => {
        clearEditor();
        skipSyncRef.current = true;
        setValue([]);
      },
      focus: () => {
        editorRef.current?.focus();
      },
      getDocument: () => {
        const editor = editorRef.current;

        if (!editor) {
          return [];
        }

        return serializeComposerEditor(editor, dataByIdRef.current);
      },
    };

    registerEditor(api);

    return () => {
      registerEditor(null);
    };
  }, [
    clearEditor,
    insertChipAtCaret,
    registerEditor,
    removeChipById,
    setValue,
  ]);

  useLayoutEffect(() => {
    if (skipSyncRef.current) {
      skipSyncRef.current = false;

      return;
    }

    const editor = editorRef.current;

    if (!editor) {
      return;
    }

    const current = serializeComposerEditor(editor, dataByIdRef.current);

    if (chatComposerDocumentsEqual(current, value)) {
      setIsEmpty(value.length === 0);

      return;
    }

    hydrateDocument(value);
  }, [hydrateDocument, value]);

  useEffect(() => {
    const editor = editorRef.current;

    if (!editor) {
      return;
    }

    const mutationObserver = new MutationObserver(() => {
      const connected = mountsRef.current.filter(
        (mount) => mount.element.isConnected,
      );

      if (connected.length !== mountsRef.current.length) {
        emitDocument();
      }
    });

    mutationObserver.observe(editor, { childList: true, subtree: true });

    return () => {
      mutationObserver.disconnect();
    };
  }, [emitDocument]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);

    if (event.defaultPrevented || disabled || readOnly) {
      return;
    }

    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();

      if (isPending) {
        stop();

        return;
      }

      if (canSubmit) {
        submit();
      }

      return;
    }

    if (event.key === 'Enter' && event.shiftKey) {
      event.preventDefault();
      document.execCommand('insertLineBreak');
      emitDocument();
    }
  };

  return (
    <>
      <div
        {...rest}
        ref={editorRef}
        role='textbox'
        aria-multiline='true'
        aria-placeholder={placeholder}
        aria-disabled={disabled || undefined}
        aria-readonly={readOnly || undefined}
        contentEditable={!disabled && !readOnly}
        data-placeholder={placeholder}
        data-empty={isEmpty ? 'true' : undefined}
        suppressContentEditableWarning
        onKeyDown={handleKeyDown}
        onInput={(event) => {
          onInput?.(event);
          emitDocument();
        }}
        onPaste={(event) => {
          onPaste?.(event);

          if (event.defaultPrevented || disabled || readOnly) {
            return;
          }

          event.preventDefault();
          const text = event.clipboardData.getData('text/plain');

          if (text) {
            document.execCommand('insertText', false, text);
            emitDocument();
          }
        }}
        onBlur={(event) => {
          onBlur?.(event);
          emitDocument();
        }}
        className={classNames(
          'mosuk-chat-composer-input',
          styles.input,
          className,
        )}
      />
      {mounts.map((mount) =>
        createPortal(mount.children, mount.element, mount.id),
      )}
    </>
  );
}
