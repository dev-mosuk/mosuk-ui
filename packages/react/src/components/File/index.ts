import { File as Component } from '@/components/File/components/component';
import type { FileProps } from '@/components/File/components/component.interface';
import { FileFallback } from '@/components/File/components/fallback/component';
import type { FileFallbackProps } from '@/components/File/components/fallback/component.interface';
import { FileIcon } from '@/components/File/components/icon/component';
import type { FileIconProps } from '@/components/File/components/icon/component.interface';
import { FileView } from '@/components/File/components/view/component';
import type { FileViewProps } from '@/components/File/components/view/component.interface';
import {
  FileAnimation,
  FilePress,
  FileVariant,
} from '@/components/File/enums/component.enums';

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
