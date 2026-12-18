import { Sortable as Component } from '@/components/Sortable/components/Sortable';
import type { SortableProps } from '@/components/Sortable/components/Sortable';
import { SortableItemHandle } from '@/components/Sortable/components/SortableItemHandle';
import type { SortableItemHandleProps } from '@/components/Sortable/components/SortableItemHandle';
import { SortableItem } from '@/components/Sortable/components/SortableItem';
import type { SortableItemProps } from '@/components/Sortable/components/SortableItem';
import { SortableOverlay } from '@/components/Sortable/components/SortableOverlay';
import type { SortableOverlayProps } from '@/components/Sortable/components/SortableOverlay';
import { SortableStrategy } from '@/components/Sortable/enums/Sortable.enums';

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