import { Specifications as Component } from '@/components/Specifications/components/Specifications';
import type { SpecificationsProps } from '@/components/Specifications/components/Specifications';
import { SpecificationsItem } from '@/components/Specifications/components/SpecificationsItem';
import type { SpecificationsItemProps } from '@/components/Specifications/components/SpecificationsItem';
import { SpecificationsItemSeparator } from '@/components/Specifications/components/SpecificationsItemSeparator';
import type { SpecificationsItemSeparatorProps } from '@/components/Specifications/components/SpecificationsItemSeparator';
import { SpecificationsItemTerm } from '@/components/Specifications/components/SpecificationsItemTerm';
import type { SpecificationsItemTermProps } from '@/components/Specifications/components/SpecificationsItemTerm';
import { SpecificationsItemValue } from '@/components/Specifications/components/SpecificationsItemValue';
import type { SpecificationsItemValueProps } from '@/components/Specifications/components/SpecificationsItemValue';

export const Specifications = Object.assign(Component, {
  Item: Object.assign(SpecificationsItem, {
    Term: SpecificationsItemTerm,
    Separator: SpecificationsItemSeparator,
    Value: SpecificationsItemValue,
  }),
});

export namespace Specifications {
  export type Props = SpecificationsProps;

  export namespace Item {
    export type Props = SpecificationsItemProps;

    export namespace Term {
      export type Props = SpecificationsItemTermProps;
    }

    export namespace Separator {
      export type Props = SpecificationsItemSeparatorProps;
    }

    export namespace Value {
      export type Props = SpecificationsItemValueProps;
    }
  }
}
