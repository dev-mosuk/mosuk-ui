import { Virtualizer as Component } from '@/components/Virtualizer/components/Virtualizer';
import type { VirtualizerProps } from '@/components/Virtualizer/components/Virtualizer';
import { VIRTUALIZER_TABLE_DEFAULT_LAYOUT_OPTIONS } from '@/components/Virtualizer/constants/Virtualizer.constant';
import {
  GridLayout,
  ListLayout,
  TableLayout,
} from 'react-aria-components/Virtualizer';
import type { TableLayoutProps } from 'react-stately/useVirtualizerState';

export const Virtualizer = Component;

export namespace Virtualizer {
  export type Props<O = object> = VirtualizerProps<O>;
}

export {
  GridLayout,
  ListLayout,
  TableLayout,
  VIRTUALIZER_TABLE_DEFAULT_LAYOUT_OPTIONS,
};

export type { TableLayoutProps };