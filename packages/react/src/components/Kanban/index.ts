import { Kanban as Component } from '@/components/Kanban/components/Kanban';
import type { KanbanProps } from '@/components/Kanban/components/Kanban';
import { KanbanCardHandle } from '@/components/Kanban/components/KanbanCardHandle';
import type { KanbanCardHandleProps } from '@/components/Kanban/components/KanbanCardHandle';
import { KanbanCardList } from '@/components/Kanban/components/KanbanCardList';
import type { KanbanCardListProps } from '@/components/Kanban/components/KanbanCardList';
import { KanbanCard } from '@/components/Kanban/components/KanbanCard';
import type { KanbanCardProps } from '@/components/Kanban/components/KanbanCard';
import { KanbanColumnBody } from '@/components/Kanban/components/KanbanColumnBody';
import type { KanbanColumnBodyProps } from '@/components/Kanban/components/KanbanColumnBody';
import { KanbanColumnHeaderActions } from '@/components/Kanban/components/KanbanColumnHeaderActions';
import type { KanbanColumnHeaderActionsProps } from '@/components/Kanban/components/KanbanColumnHeaderActions';
import { KanbanColumnHeaderCount } from '@/components/Kanban/components/KanbanColumnHeaderCount';
import type { KanbanColumnHeaderCountProps } from '@/components/Kanban/components/KanbanColumnHeaderCount';
import { KanbanColumnHeader } from '@/components/Kanban/components/KanbanColumnHeader';
import type { KanbanColumnHeaderProps } from '@/components/Kanban/components/KanbanColumnHeader';
import { KanbanColumn } from '@/components/Kanban/components/KanbanColumn';
import type { KanbanColumnProps } from '@/components/Kanban/components/KanbanColumn';
import { KanbanDropIndicator } from '@/components/Kanban/components/KanbanDropIndicator';
import type { KanbanDropIndicatorProps } from '@/components/Kanban/components/KanbanDropIndicator';
import { KanbanEmpty } from '@/components/Kanban/components/KanbanEmpty';
import type { KanbanEmptyProps } from '@/components/Kanban/components/KanbanEmpty';
import { KanbanOverlay } from '@/components/Kanban/components/KanbanOverlay';
import type { KanbanOverlayProps } from '@/components/Kanban/components/KanbanOverlay';
import {
  useKanban,
  useKanbanColumn,
} from '@/components/Kanban/hooks/useKanban.hook';
import type {
  UseKanbanColumnReturn,
  UseKanbanProps,
  UseKanbanReturn,
} from '@/components/Kanban/hooks/useKanban.hook';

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
