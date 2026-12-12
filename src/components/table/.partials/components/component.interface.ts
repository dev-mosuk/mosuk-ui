import type { TableVariant } from '@/components/table/.partials/enums/component.enums';
import type { CSSProperties, ReactNode, Ref } from 'react';

type TableOwnProps = {
  ref?: Ref<HTMLDivElement>;
  variant?: TableVariant | `${TableVariant}`;
  'data-virtualized'?: boolean;
  style?: CSSProperties;
  className?: string;
  children?: ReactNode;
};

export type TableProps = TableOwnProps;
