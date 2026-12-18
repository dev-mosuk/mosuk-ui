import { ColorPicker as Component } from '@/components/ColorPicker/components/ColorPicker';
import { ColorPickerPopover } from '@/components/ColorPicker/components/ColorPickerPopover';
import { ColorPickerTrigger } from '@/components/ColorPicker/components/ColorPickerTrigger';
import type {
  ColorPickerPopoverProps,
  ColorPickerProps,
  ColorPickerTriggerProps,
} from '@/components/ColorPicker/types/ColorPicker.types';

export { getColorChannels, parseColor } from 'react-aria-components';

export type {
  Color,
  ColorChannel,
  ColorFormat,
  ColorSpace,
} from 'react-stately/Color';

export const ColorPicker = Object.assign(Component, {
  Root: Component,
  Trigger: ColorPickerTrigger,
  Popover: ColorPickerPopover,
});

export namespace ColorPicker {
  export type Props = ColorPickerProps;

  export namespace Trigger {
    export type Props = ColorPickerTriggerProps;
  }

  export namespace Popover {
    export type Props = ColorPickerPopoverProps;
  }
}
