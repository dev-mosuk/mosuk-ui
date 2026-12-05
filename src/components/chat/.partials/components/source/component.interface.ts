import type { AnchorHTMLAttributes, ReactNode } from 'react';

export interface ChatSourceItem {
  href?: string;
  title?: string;
  description?: string;
  faviconUrl?: string;
}

export interface ChatSourceProps extends Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  'children' | 'title'
> {
  href?: string;
  title?: string;
  description?: string;
  faviconUrl?: string;
  enablePreview?: boolean;
  children?: ReactNode;
}
