import { ListBox as Component } from '@/components/ListBox/components/ListBox';
import type { ListBoxProps } from '@/components/ListBox/components/ListBox';
import { ListBoxItemIndicator } from '@/components/ListBox/components/ListBoxItemIndicator';
import type { ListBoxItemIndicatorProps } from '@/components/ListBox/components/ListBoxItemIndicator';
import { ListBoxItem } from '@/components/ListBox/components/ListBoxItem';
import type { ListBoxItemProps } from '@/components/ListBox/components/ListBoxItem';
import {
  ListBoxMode,
  ListBoxVariant,
} from '@/components/ListBox/enums/ListBox.enums';
import {
  useListBox as BaseUseListBox,
} from '@/components/ListBox/hooks/useListBox.hook';
import type { UseListBoxProps } from '@/components/ListBox/hooks/useListBox.hook';

export const ListBox = Object.assign(Component, {
  Item: Object.assign(ListBoxItem, {
    Indicator: ListBoxItemIndicator,
  }),
  ENUMS: {
    Mode: ListBoxMode,
    Variant: ListBoxVariant,
  },
});

export namespace ListBox {
  export type Props = ListBoxProps;

  export namespace Item {
    export type Props = ListBoxItemProps;

    export namespace Indicator {
      export type Props = ListBoxItemIndicatorProps;
    }
  }
}

export const useListBox = BaseUseListBox;

export namespace useListBox {
  export type Props = UseListBoxProps;
}