import { TableBodyLoadMoreContent } from '@/components/Table/components/TableBodyLoadMoreContent';
import type { TableBodyLoadMoreContentProps } from '@/components/Table/components/TableBodyLoadMoreContent';
import { TableBodyLoadMore } from '@/components/Table/components/TableBodyLoadMore';
import type { TableBodyLoadMoreProps } from '@/components/Table/components/TableBodyLoadMore';
import { TableBodyRowCell } from '@/components/Table/components/TableBodyRowCell';
import type { TableBodyRowCellProps } from '@/components/Table/components/TableBodyRowCell';
import { TableBodyRowCollection } from '@/components/Table/components/TableBodyRowCollection';
import type { TableBodyRowCollectionProps } from '@/components/Table/components/TableBodyRowCollection';
import { TableBodyRow } from '@/components/Table/components/TableBodyRow';
import type { TableBodyRowProps } from '@/components/Table/components/TableBodyRow';
import { TableBody } from '@/components/Table/components/TableBody';
import type { TableBodyProps } from '@/components/Table/components/TableBody';
import { Table as Component } from '@/components/Table/components/Table';
import type { TableProps } from '@/components/Table/components/Table';
import { TableContent } from '@/components/Table/components/TableContent';
import type { TableContentProps } from '@/components/Table/components/TableContent';
import { TableContentFootColumn } from '@/components/Table/components/TableContentFootColumn';
import type { TableContentFootColumnProps } from '@/components/Table/components/TableContentFootColumn';
import { TableContentFoot } from '@/components/Table/components/TableContentFoot';
import type { TableContentFootProps } from '@/components/Table/components/TableContentFoot';
import { TableFooter } from '@/components/Table/components/TableFooter';
import type { TableFooterProps } from '@/components/Table/components/TableFooter';
import { TableHeaderColumnResizer } from '@/components/Table/components/TableHeaderColumnResizer';
import type { TableHeaderColumnResizerProps } from '@/components/Table/components/TableHeaderColumnResizer';
import { TableHeaderColumnSortable } from '@/components/Table/components/TableHeaderColumnSortable';
import type { TableHeaderColumnSortableProps } from '@/components/Table/components/TableHeaderColumnSortable';
import { TableHeaderColumn } from '@/components/Table/components/TableHeaderColumn';
import type { TableHeaderColumnProps } from '@/components/Table/components/TableHeaderColumn';
import { TableHeader } from '@/components/Table/components/TableHeader';
import type { TableHeaderProps } from '@/components/Table/components/TableHeader';
import { TableScroll } from '@/components/Table/components/TableScroll';
import type { TableScrollProps } from '@/components/Table/components/TableScroll';
import {
  TableStickyEdge,
  TableVariant,
} from '@/components/Table/enums/Table.enums';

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
