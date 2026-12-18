import { Kanban as Component } from '@/components/Kanban/components/component';
import type { KanbanProps } from '@/components/Kanban/components/component.interface';
import { KanbanCardHandle } from '@/components/Kanban/components/card-handle/component';
import type { KanbanCardHandleProps } from '@/components/Kanban/components/card-handle/component.interface';
import { KanbanCardList } from '@/components/Kanban/components/card-list/component';
import type { KanbanCardListProps } from '@/components/Kanban/components/card-list/component.interface';
import { KanbanCard } from '@/components/Kanban/components/card/component';
import type { KanbanCardProps } from '@/components/Kanban/components/card/component.interface';
import { KanbanColumnBody } from '@/components/Kanban/components/column-body/component';
import type { KanbanColumnBodyProps } from '@/components/Kanban/components/column-body/component.interface';
import { KanbanColumnHeaderActions } from '@/components/Kanban/components/column-header-actions/component';
import type { KanbanColumnHeaderActionsProps } from '@/components/Kanban/components/column-header-actions/component.interface';
import { KanbanColumnHeaderCount } from '@/components/Kanban/components/column-header-count/component';
import type { KanbanColumnHeaderCountProps } from '@/components/Kanban/components/column-header-count/component.interface';
import { KanbanColumnHeader } from '@/components/Kanban/components/column-header/component';
import type { KanbanColumnHeaderProps } from '@/components/Kanban/components/column-header/component.interface';
import { KanbanColumn } from '@/components/Kanban/components/column/component';
import type { KanbanColumnProps } from '@/components/Kanban/components/column/component.interface';
import { KanbanDropIndicator } from '@/components/Kanban/components/drop-indicator/component';
import type { KanbanDropIndicatorProps } from '@/components/Kanban/components/drop-indicator/component.interface';
import { KanbanEmpty } from '@/components/Kanban/components/empty/component';
import type { KanbanEmptyProps } from '@/components/Kanban/components/empty/component.interface';
import { KanbanOverlay } from '@/components/Kanban/components/overlay/component';
import type { KanbanOverlayProps } from '@/components/Kanban/components/overlay/component.interface';
import {
  useKanban,
  useKanbanColumn,
} from '@/components/Kanban/hooks/hook';
import type {
  UseKanbanColumnReturn,
  UseKanbanProps,
  UseKanbanReturn,
} from '@/components/Kanban/hooks/hook.interface';

export { useKanban, useKanbanColumn };
export type { UseKanbanColumnReturn, UseKanbanProps, UseKanbanReturn };

export const Kanban = Object.assign(Component, {
  Column: Object.assign(KanbanColumn, {
    Header: Object.assign(KanbanColumnHeader, {
      Count: KanbanColumnHeaderCount,
      Actions: KanbanColumnHeaderActions,
    }),
    Body: KanbanColumnBody,
  }),
  CardList: KanbanCardList,
  Card: Object.assign(KanbanCard, {
    Handle: KanbanCardHandle,
  }),
  DropIndicator: KanbanDropIndicator,
  Empty: KanbanEmpty,
  Overlay: KanbanOverlay,
});

export namespace Kanban {
  export type Props<T = unknown> = KanbanProps<T>;

  export namespace Column {
    export type Props = KanbanColumnProps;

    export namespace Header {
      export type Props = KanbanColumnHeaderProps;

      export namespace Count {
        export type Props = KanbanColumnHeaderCountProps;
      }

      export namespace Actions {
        export type Props = KanbanColumnHeaderActionsProps;
      }
    }

    export namespace Body {
      export type Props = KanbanColumnBodyProps;
    }
  }

  export namespace CardList {
    export type Props = KanbanCardListProps;
  }

  export namespace Card {
    export type Props = KanbanCardProps;

    export namespace Handle {
      export type Props = KanbanCardHandleProps;
    }
  }

  export namespace DropIndicator {
    export type Props = KanbanDropIndicatorProps;
  }

  export namespace Empty {
    export type Props = KanbanEmptyProps;
  }

  export namespace Overlay {
    export type Props = KanbanOverlayProps;
  }
}
