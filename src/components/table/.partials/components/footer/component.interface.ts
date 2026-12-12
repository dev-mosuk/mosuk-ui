import type { HTMLAttributes, ReactNode } from 'react';

export type TableFooterProps = HTMLAttributes<HTMLDivElement> & {
  children?: ReactNode;
};