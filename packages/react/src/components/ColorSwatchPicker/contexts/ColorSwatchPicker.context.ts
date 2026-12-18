import type { ColorSwatchPickerItemRenderProps } from '@/components/ColorSwatchPicker/types/ColorSwatchPicker.types';
import { createContext } from 'react';

export type ColorSwatchPickerItemContextValue = {
  state?: ColorSwatchPickerItemRenderProps;
};

export const ColorSwatchPickerItemContext =
  createContext<ColorSwatchPickerItemContextValue>({});
