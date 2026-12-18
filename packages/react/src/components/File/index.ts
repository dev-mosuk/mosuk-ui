import { File as Component } from '@/components/File/components/File';
import type { FileProps } from '@/components/File/components/File';
import { FileFallback } from '@/components/File/components/FileFallback';
import type { FileFallbackProps } from '@/components/File/components/FileFallback';
import { FileIcon } from '@/components/File/components/FileIcon';
import type { FileIconProps } from '@/components/File/components/FileIcon';
import { FileView } from '@/components/File/components/FileView';
import type { FileViewProps } from '@/components/File/components/FileView';
import {
  FileAnimation,
  FilePress,
  FileVariant,
} from '@/components/File/enums/File.enums';

export const File = Object.assign(Component, {
  View: FileView,
  Fallback: FileFallback,
  Icon: FileIcon,
  ENUMS: {
    Variant: FileVariant,
    Animation: FileAnimation,
    Press: FilePress,
  },
});

export namespace File {
  export type Props<C = 'div'> = FileProps<C>;

  export namespace View {
    export type Props<C = 'img'> = FileViewProps<C>;
  }

  export namespace Fallback {
    export type Props<C = 'span'> = FileFallbackProps<C>;
  }

  export namespace Icon {
    export type Props = FileIconProps;
  }
}
