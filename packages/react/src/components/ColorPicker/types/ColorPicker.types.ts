import type { ReactNode } from 'react';
import type { ButtonProps as RacButtonProps } from 'react-aria-components/Button';
import type { ColorPickerProps as RacColorPickerProps } from 'react-aria-components/ColorPicker';
import type { PopoverProps as RacPopoverProps } from 'react-aria-components/Popover';

export type ColorPickerProps = Omit<RacColorPickerProps, 'className'> & {
  className?: string;
  children?: ReactNode;
};

export type ColorPickerTriggerProps = Omit<RacButtonProps, 'className'> & {
  className?: string;
};

export type ColorPickerPopoverProps = Omit<
  RacPopoverProps,
  'className' | 'children'
> & {
  className?: string;
  children?: ReactNode;
};
