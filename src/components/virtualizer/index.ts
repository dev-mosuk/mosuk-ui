import { Virtualizer as Component } from '@/components/virtualizer/.partials/components/component';
import type { VirtualizerProps } from '@/components/virtualizer/.partials/components/component.interface';
import { VIRTUALIZER_TABLE_DEFAULT_LAYOUT_OPTIONS } from '@/components/virtualizer/.partials/constants/component.constants';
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