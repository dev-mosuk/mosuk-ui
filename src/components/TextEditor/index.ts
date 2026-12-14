import { TextEditor as Component } from '@/components/TextEditor/components/TextEditor';
import { TextEditorActionButton } from '@/components/TextEditor/components/TextEditorActionButton';
import { TextEditorAlignButton } from '@/components/TextEditor/components/TextEditorAlignButton';
import { TextEditorCommandButton } from '@/components/TextEditor/components/TextEditorCommandButton';
import { TextEditorContent } from '@/components/TextEditor/components/TextEditorContent';
import { TextEditorHeadingSelect } from '@/components/TextEditor/components/TextEditorHeadingSelect';
import { TextEditorLinkPopover } from '@/components/TextEditor/components/TextEditorLinkPopover';
import { TextEditorToggleButton } from '@/components/TextEditor/components/TextEditorToggleButton';
import { TextEditorToolbar } from '@/components/TextEditor/components/TextEditorToolbar';
import { TextEditorToolbarGroup } from '@/components/TextEditor/components/TextEditorToolbarGroup';
import { TextEditorVariant } from '@/components/TextEditor/enums/TextEditor.enums';
import { useTextEditor } from '@/components/TextEditor/hooks/useTextEditor.hook';
import { useTextEditorState } from '@/components/TextEditor/hooks/useTextEditorState.hook';
import type {
  TextEditorActionButtonProps,
  TextEditorAlignButtonProps,
  TextEditorCommandButtonProps,
  TextEditorContentProps,
  TextEditorHeadingSelectProps,
  TextEditorLinkPopoverProps,
  TextEditorProps,
  TextEditorToggleButtonProps,
  TextEditorToolbarGroupProps,
  TextEditorToolbarProps,
  TextEditorValueChangeDetails,
  UseTextEditorProps,
} from '@/components/TextEditor/types/TextEditor.types';

export type { Editor, JSONContent } from '@tiptap/core';

export const TextEditor = Object.assign(Component, {
  Content: TextEditorContent,
  Toolbar: TextEditorToolbar,
  ToolbarGroup: TextEditorToolbarGroup,
  ToggleButton: TextEditorToggleButton,
  ActionButton: TextEditorActionButton,
  CommandButton: TextEditorCommandButton,
  AlignButton: TextEditorAlignButton,
  HeadingSelect: TextEditorHeadingSelect,
  LinkPopover: TextEditorLinkPopover,
  ENUMS: {
    Variant: TextEditorVariant,
  },
});

export { useTextEditor, useTextEditorState };

export namespace TextEditor {
  export type Props = TextEditorProps;
  export type ValueChangeDetails = TextEditorValueChangeDetails;

  export namespace Content {
    export type Props = TextEditorContentProps;
  }

  export namespace Toolbar {
    export type Props = TextEditorToolbarProps;
  }

  export namespace ToolbarGroup {
    export type Props = TextEditorToolbarGroupProps;
  }

  export namespace ToggleButton {
    export type Props = TextEditorToggleButtonProps;
  }

  export namespace ActionButton {
    export type Props = TextEditorActionButtonProps;
  }

  export namespace CommandButton {
    export type Props = TextEditorCommandButtonProps;
  }

  export namespace AlignButton {
    export type Props = TextEditorAlignButtonProps;
  }

  export namespace HeadingSelect {
    export type Props = TextEditorHeadingSelectProps;
  }

  export namespace LinkPopover {
    export type Props = TextEditorLinkPopoverProps;
  }
}

export namespace useTextEditor {
  export type Props = UseTextEditorProps;
}
