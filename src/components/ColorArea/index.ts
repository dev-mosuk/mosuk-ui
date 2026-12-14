import { ColorArea as Component } from '@/components/ColorArea/components/ColorArea';
import { ColorAreaThumb } from '@/components/ColorArea/components/ColorAreaThumb';
import type {
  ColorAreaProps,
  ColorAreaThumbProps,
} from '@/components/ColorArea/types/ColorArea.types';

export const ColorArea = Object.assign(Component, {
  Thumb: ColorAreaThumb,
});

export namespace ColorArea {
  export type Props = ColorAreaProps;

  export namespace Thumb {
    export type Props = ColorAreaThumbProps;
  }
}
