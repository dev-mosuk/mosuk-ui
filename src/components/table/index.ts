import { TableBodyLoadMoreContent } from '@/components/table/.partials/components/body-load-more-content/component';
import type { TableBodyLoadMoreContentProps } from '@/components/table/.partials/components/body-load-more-content/component.interface';
import { TableBodyLoadMore } from '@/components/table/.partials/components/body-load-more/component';
import type { TableBodyLoadMoreProps } from '@/components/table/.partials/components/body-load-more/component.interface';
import { TableBodyRowCell } from '@/components/table/.partials/components/body-row-cell/component';
import type { TableBodyRowCellProps } from '@/components/table/.partials/components/body-row-cell/component.interface';
import { TableBodyRowCollection } from '@/components/table/.partials/components/body-row-collection/component';
import type { TableBodyRowCollectionProps } from '@/components/table/.partials/components/body-row-collection/component.interface';
import { TableBodyRow } from '@/components/table/.partials/components/body-row/component';
import type { TableBodyRowProps } from '@/components/table/.partials/components/body-row/component.interface';
import { TableBody } from '@/components/table/.partials/components/body/component';
import type { TableBodyProps } from '@/components/table/.partials/components/body/component.interface';
import { Table as Component } from '@/components/table/.partials/components/component';
import type { TableProps } from '@/components/table/.partials/components/component.interface';
import { TableContent } from '@/components/table/.partials/components/content/component';
import type { TableContentProps } from '@/components/table/.partials/components/content/component.interface';
import { TableContentFootColumn } from '@/components/table/.partials/components/content-foot-column/component';
import type { TableContentFootColumnProps } from '@/components/table/.partials/components/content-foot-column/component.interface';
import { TableContentFoot } from '@/components/table/.partials/components/content-foot/component';
import type { TableContentFootProps } from '@/components/table/.partials/components/content-foot/component.interface';
import { TableFooter } from '@/components/table/.partials/components/footer/component';
import type { TableFooterProps } from '@/components/table/.partials/components/footer/component.interface';
import { TableHeaderColumnResizer } from '@/components/table/.partials/components/header-column-resizer/component';
import type { TableHeaderColumnResizerProps } from '@/components/table/.partials/components/header-column-resizer/component.interface';
import { TableHeaderColumnSortable } from '@/components/table/.partials/components/header-column-sortable/component';
import type { TableHeaderColumnSortableProps } from '@/components/table/.partials/components/header-column-sortable/component.interface';
import { TableHeaderColumn } from '@/components/table/.partials/components/header-column/component';
import type { TableHeaderColumnProps } from '@/components/table/.partials/components/header-column/component.interface';
import { TableHeader } from '@/components/table/.partials/components/header/component';
import type { TableHeaderProps } from '@/components/table/.partials/components/header/component.interface';
import { TableScroll } from '@/components/table/.partials/components/scroll/component';
import type { TableScrollProps } from '@/components/table/.partials/components/scroll/component.interface';
import {
  TableStickyEdge,
  TableVariant,
} from '@/components/table/.partials/enums/component.enums';

export const Table = Object.assign(Component, {
  Scroll: TableScroll,
  Content: Object.assign(TableContent, {
    Foot: Object.assign(TableContentFoot, {
      Column: TableContentFootColumn,
    }),
  }),
  Header: Object.assign(TableHeader, {
    Column: Object.assign(TableHeaderColumn, {
      Sortable: TableHeaderColumnSortable,
      Resizer: TableHeaderColumnResizer,
    }),
  }),
  Body: Object.assign(TableBody, {
    Row: Object.assign(TableBodyRow, {
      Cell: TableBodyRowCell,
      Collection: TableBodyRowCollection,
    }),
    LoadMore: Object.assign(TableBodyLoadMore, {
      Content: TableBodyLoadMoreContent,
    }),
  }),
  Footer: TableFooter,
  ENUMS: {
    Variant: TableVariant,
    StickyEdge: TableStickyEdge,
  },
});

export namespace Table {
  export type Props = TableProps;

  export namespace Scroll {
    export type Props = TableScrollProps;
  }

  export namespace Content {
    export type Props = TableContentProps;

    export namespace Foot {
      export type Props = TableContentFootProps;

      export namespace Column {
        export type Props = TableContentFootColumnProps;
      }
    }
  }

  export namespace Header {
    export type Props<T extends object = object> = TableHeaderProps<T>;

    export namespace Column {
      export type Props = TableHeaderColumnProps;

      export namespace Sortable {
        export type Props = TableHeaderColumnSortableProps;
      }

      export namespace Resizer {
        export type Props = TableHeaderColumnResizerProps;
      }
    }
  }

  export namespace Body {
    export type Props<T extends object = object> = TableBodyProps<T>;

    export namespace Row {
      export type Props<T extends object = object> = TableBodyRowProps<T>;

      export namespace Cell {
        export type Props = TableBodyRowCellProps;
      }

      export namespace Collection {
        export type Props<T> = TableBodyRowCollectionProps<T>;
      }
    }

    export namespace LoadMore {
      export type Props = TableBodyLoadMoreProps;

      export namespace Content {
        export type Props = TableBodyLoadMoreContentProps;
      }
    }
  }

  export namespace Footer {
    export type Props = TableFooterProps;
  }
}
