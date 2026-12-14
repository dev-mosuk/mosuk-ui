import type { Extensions } from '@tiptap/core';
import Highlight from '@tiptap/extension-highlight';
import Link from '@tiptap/extension-link';
import Subscript from '@tiptap/extension-subscript';
import Superscript from '@tiptap/extension-superscript';
import TextAlign from '@tiptap/extension-text-align';
import Underline from '@tiptap/extension-underline';
import { CharacterCount, Placeholder } from '@tiptap/extensions';
import StarterKit from '@tiptap/starter-kit';

export type BuildTextEditorExtensionsOptions = {
  placeholder: string;
  maxLength?: number;
  extra?: Extensions;
};

export function buildTextEditorExtensions({
  placeholder,
  maxLength,
  extra,
}: BuildTextEditorExtensionsOptions): Extensions {
  const extensions: Extensions = [
    StarterKit,
    Underline,
    Highlight,
    Subscript,
    Superscript,
    TextAlign.configure({
      types: ['heading', 'paragraph'],
    }),
    Link.configure({
      openOnClick: false,
    }),
    Placeholder.configure({
      placeholder,
    }),
    CharacterCount.configure({
      limit: maxLength ?? null,
    }),
  ];

  if (extra?.length) {
    extensions.push(...extra);
  }

  return extensions;
}
