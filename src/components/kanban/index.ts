import { Kanban as Component } from '@/components/kanban/.partials/components/component';
import type { KanbanProps } from '@/components/kanban/.partials/components/component.interface';
import { KanbanCardHandle } from '@/components/kanban/.partials/components/card-handle/component';
import type { KanbanCardHandleProps } from '@/components/kanban/.partials/components/card-handle/component.interface';
import { KanbanCardList } from '@/components/kanban/.partials/components/card-list/component';
import type { KanbanCardListProps } from '@/components/kanban/.partials/components/card-list/component.interface';
import { KanbanCard } from '@/components/kanban/.partials/components/card/component';
import type { KanbanCardProps } from '@/components/kanban/.partials/components/card/component.interface';
import { KanbanColumnBody } from '@/components/kanban/.partials/components/column-body/component';
import type { KanbanColumnBodyProps } from '@/components/kanban/.partials/components/column-body/component.interface';
import { KanbanColumnHeaderActions } from '@/components/kanban/.partials/components/column-header-actions/component';
import type { KanbanColumnHeaderActionsProps } from '@/components/kanban/.partials/components/column-header-actions/component.interface';
import { KanbanColumnHeaderCount } from '@/components/kanban/.partials/components/column-header-count/component';
import type { KanbanColumnHeaderCountProps } from '@/components/kanban/.partials/components/column-header-count/component.interface';
import { KanbanColumnHeader } from '@/components/kanban/.partials/components/column-header/component';
import type { KanbanColumnHeaderProps } from '@/components/kanban/.partials/components/column-header/component.interface';
import { KanbanColumn } from '@/components/kanban/.partials/components/column/component';
import type { KanbanColumnProps } from '@/components/kanban/.partials/components/column/component.interface';
import { KanbanDropIndicator } from '@/components/kanban/.partials/components/drop-indicator/component';
import type { KanbanDropIndicatorProps } from '@/components/kanban/.partials/components/drop-indicator/component.interface';
import { KanbanEmpty } from '@/components/kanban/.partials/components/empty/component';
import type { KanbanEmptyProps } from '@/components/kanban/.partials/components/empty/component.interface';
import { KanbanOverlay } from '@/components/kanban/.partials/components/overlay/component';
import type { KanbanOverlayProps } from '@/components/kanban/.partials/components/overlay/component.interface';
import {
  useKanban,
  useKanbanColumn,
} from '@/components/kanban/.partials/hooks/hook';
import type {
  UseKanbanColumnReturn,
  UseKanbanProps,
  UseKanbanReturn,
} from '@/components/kanban/.partials/hooks/hook.interface';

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
