import { ListBox as Component } from '@/components/ListBox/components/component';
import type { ListBoxProps } from '@/components/ListBox/components/component.interface';
import { ListBoxItemIndicator } from '@/components/ListBox/components/item-indicator/component';
import type { ListBoxItemIndicatorProps } from '@/components/ListBox/components/item-indicator/component.interface';
import { ListBoxItem } from '@/components/ListBox/components/item/component';
import type { ListBoxItemProps } from '@/components/ListBox/components/item/component.interface';
import {
  ListBoxMode,
  ListBoxVariant,
} from '@/components/ListBox/enums/component.enums';
import { useListBox as BaseUseListBox } from '@/components/ListBox/hooks/hook';
import type { UseListBoxProps } from '@/components/ListBox/hooks/hook.interface';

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
