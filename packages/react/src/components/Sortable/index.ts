import { Sortable as Component } from '@/components/Sortable/components/component';
import type { SortableProps } from '@/components/Sortable/components/component.interface';
import { SortableItemHandle } from '@/components/Sortable/components/item-handle/component';
import type { SortableItemHandleProps } from '@/components/Sortable/components/item-handle/component.interface';
import { SortableItem } from '@/components/Sortable/components/item/component';
import type { SortableItemProps } from '@/components/Sortable/components/item/component.interface';
import { SortableOverlay } from '@/components/Sortable/components/overlay/component';
import type { SortableOverlayProps } from '@/components/Sortable/components/overlay/component.interface';
import { SortableStrategy } from '@/components/Sortable/enums/component.enums';

export { arrayMove, useSortable } from '@dnd-kit/sortable';

export const Sortable = Object.assign(Component, {
  Item: Object.assign(SortableItem, {
    Handle: SortableItemHandle,
  }),
  Overlay: SortableOverlay,
  ENUMS: {
    Strategy: SortableStrategy,
  },
});

export namespace Sortable {
  export type Props<T = unknown> = SortableProps<T>;

  export namespace Item {
    export type Props = SortableItemProps;

    export namespace Handle {
      export type Props = SortableItemHandleProps;
    }
  }

  export namespace Overlay {
    export type Props = SortableOverlayProps;
  }
}
