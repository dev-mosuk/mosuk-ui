import type {
  ChatComposerChipSegment,
  ChatComposerDocument,
  ChatComposerSegment,
  ChatComposerTextSegment,
} from '@/components/chat/.partials/components/composer/component.interface';

export const ZERO_WIDTH_SPACE = '\u200B';

export function chatComposerCanSubmit(
  document: ChatComposerDocument,
): boolean {
  return document.some((segment) => {
    if (segment.type === 'chip') {
      return true;
    }

    return segment.text.trim().length > 0;
  });
}

export function chatComposerDocumentsEqual(
  a: ChatComposerDocument,
  b: ChatComposerDocument,
): boolean {
  if (a.length !== b.length) {
    return false;
  }

  return a.every((segment, index) => {
    const other = b[index];

    if (segment.type !== other.type) {
      return false;
    }

    if (segment.type === 'text' && other.type === 'text') {
      return segment.text === other.text;
    }

    if (segment.type === 'chip' && other.type === 'chip') {
      return segment.id === other.id;
    }

    return false;
  });
}

function pushText(segments: ChatComposerSegment[], text: string) {
  if (!text) {
    return;
  }

  const last = segments[segments.length - 1];

  if (last?.type === 'text') {
    last.text += text;
    return;
  }

  const segment: ChatComposerTextSegment = { type: 'text', text };
  segments.push(segment);
}

export function serializeComposerEditor(
  editor: HTMLElement,
  dataById: Map<string, unknown>,
): ChatComposerDocument {
  const segments: ChatComposerSegment[] = [];

  const walk = (node: Node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = (node.textContent ?? '').replaceAll(ZERO_WIDTH_SPACE, '');
      pushText(segments, text);
      return;
    }

    if (node.nodeType !== Node.ELEMENT_NODE) {
      return;
    }

    const element = node as HTMLElement;

    if (element.dataset.chipId) {
      const segment: ChatComposerChipSegment = {
        type: 'chip',
        id: element.dataset.chipId,
      };

      if (dataById.has(element.dataset.chipId)) {
        segment.data = dataById.get(element.dataset.chipId);
      }

      segments.push(segment);
      return;
    }

    if (element.tagName === 'BR') {
      pushText(segments, '\n');
      return;
    }

    if (element.tagName === 'DIV' || element.tagName === 'P') {
      if (segments.length > 0) {
        const last = segments[segments.length - 1];
        const needsBreak =
          last?.type === 'chip' ||
          (last?.type === 'text' && !last.text.endsWith('\n'));

        if (needsBreak) {
          pushText(segments, '\n');
        }
      }
    }

    for (const child of Array.from(element.childNodes)) {
      walk(child);
    }
  };

  for (const child of Array.from(editor.childNodes)) {
    walk(child);
  }

  while (segments.length > 0) {
    const last = segments[segments.length - 1];

    if (last.type === 'text' && last.text.trim().length === 0) {
      segments.pop();
      continue;
    }

    break;
  }

  return segments;
}
